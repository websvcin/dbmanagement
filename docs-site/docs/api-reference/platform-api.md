---
title: Platform API
slug: /api-reference/platform-api
---

# Platform API

Everything a platform admin does in the admin pages can also be done by a script or by another product.

There are **two REST APIs, kept separate on purpose**:

| | Tenant API | Platform API |
|---|---|---|
| For | a tenant's own product | platform admins, scripts, other products that run the platform |
| Address | `/dbmanagement/api/v1` | `/dbmanagement/api/admin/v1` |
| Key | developer key `dbk_live_…`, one per tenant's product | platform key `dba_live_…`, made under **Admin > Developers** |
| Sees | its own databases only | the whole platform, as far as the key's scopes allow |
| Description | `/dbmanagement/openapi/v1.json`, `/dbmanagement/swagger` | `/dbmanagement/openapi/admin-v1.json`, `/dbmanagement/swagger/admin` |

A developer key never works on the platform API, and a platform key never works on the tenant API.

## Keys and scopes

Make a key under **Admin > Developers > New platform key**. The key is shown once; only a hash is stored. Give each key the least it needs and an expiry.

A key holds **scopes**. Every area has `area:read` and `area:write` (write includes read):

| Area | Covers |
|---|---|
| `tenants` | register, suspend, reactivate and remove tenants |
| `products` | register products, choose the kinds each offers |
| `allocations` | give a product to a tenant, change limits, choose where databases go |
| `links` | give a tenant a product with **no databases yet** (`POST /tenants/{id}/products/{product}/link`). Cannot set a quota or create keys; `allocations:write` does not include it |
| `keys` | issue and revoke developer keys |
| `requests` | approve or decline quota and product requests |
| `databases` | create for a tenant, delete, restore, remove permanently, move, import |
| `hosts` | add, test, change, remove and scan hosts |
| `platform` | engines, providers, settings, sign-up |
| `audit` | read the audit log |
| `secrets` | show or change a database's password (always audited) |
| `adminkeys` | issue and revoke platform keys |

Two shortcuts: `read` (read-only everywhere **except** secrets and platform keys) and `*` (everything).

A key can only issue a platform key that holds no more than it holds itself, so a narrow key can never create a broad one.

Every call is written to the audit log with the key's name as the actor, for example `api:onboarding-script (dba_live_ab12cd34)`.

## Lists

Lists are paged and searchable: `GET /tenants?q=acme&page=1&size=25` answers `{ "items": [...], "total": 120, "page": 1, "size": 25 }`. `size` is 1 to 100.

## Onboard a customer end to end

A script whose key holds `tenants:write`, `allocations:write` and `keys:write`:

```bash
BASE=https://your-app/dbmanagement/api/admin/v1
AUTH="Authorization: Bearer dba_live_xxxxxxxx.yyyyyyyy"

# 1. the tenant
curl -X POST $BASE/tenants -H "$AUTH" -H "Content-Type: application/json" \
  -d '{ "name": "Acme Corp", "id": "acme", "contact": "ops@acme.com" }'

# 2. give it a product: the most of each kind (a limit, nothing is created yet)
curl -X POST $BASE/tenants/acme/allocations -H "$AUTH" -H "Content-Type: application/json" \
  -d '{ "product": "CrudApi", "limits": { "MySQL": 3, "SQLite": 1 }, "storageMb": 1024 }'

# 3. a developer key for that product (the answer has the key, once)
curl -X POST $BASE/allocations/alc_xxxx/keys -H "$AUTH" -H "Content-Type: application/json" -d '{}'
```

The product then uses that developer key with the [tenant API](./overview.md).

Only kinds that have a **working host** can be given or offered. Asking for another gets `422` with the reason.

## Calls

**Overview and keys**

| Call | What it does |
|---|---|
| `GET /overview` | counts: tenants, products, waiting requests, host health |
| `GET /scopes` | what this key may do, and every scope that exists |
| `GET /admin-keys`, `POST /admin-keys`, `DELETE /admin-keys/{id}` | platform keys (`adminkeys`) |
| `POST /admin-keys/{id}/regenerate` | a new secret for an existing key: same id, name and permissions; the old secret stops working at once; the new key is in the answer once. Send `expiresAt` to set a new expiry (required when the key has expired); a revoked key cannot be regenerated, and a key can only regenerate one whose permissions it holds (`adminkeys:write`) |

**Platform** (`platform`)

| Call | What it does |
|---|---|
| `GET /engines`, `PUT /engines/{name}` | allow or block a kind; `usable` means allowed and has a working host |
| `GET /providers`, `PUT /providers/{name}` | allow or block Standalone, Plesk, cPanel, SqLiteDb |
| `GET /settings`, `PUT /settings` | how passwords may be shown, and how often |
| `PUT /settings/signup` | self-service sign-up |

**Hosts** (`hosts`)

| Call | What it does |
|---|---|
| `GET /hosts`, `GET /hosts/{id}` | hosts with their health. Credential **values are never returned**, only their names |
| `POST /hosts/test` | test details without saving them |
| `POST /hosts` | add a host (tested first; `allowEngine` for a SqLiteDb host) |
| `PATCH /hosts/{id}` | change where and how it is reached; a credential left out keeps the stored one |
| `POST /hosts/{id}/recheck` | test a saved host again |
| `DELETE /hosts/{id}` | remove it (refused while it holds databases) |
| `POST /hosts/{id}/scan` | list unmanaged databases (Plesk, cPanel, SqLiteDb) |
| `POST /hosts/{id}/import` | manage an existing database without changing it (`databases:write`) |

**Products and tenants** (`products`, `tenants`)

| Call | What it does |
|---|---|
| `GET /products`, `POST /products`, `GET /products/{name}` | register and read products |
| `DELETE /products/{name}?confirm=<name>` | delete a product nobody uses. `409 product_in_use` while a tenant has it or any database (even one kept after deletion) belongs to it; waiting requests for it are declined |
| `PUT /products/{name}/kinds` | the kinds a product offers. The only way to stop offering a kind. Each kind keeps its own limit; a newly offered kind starts at `0`; a kind the product still uses cannot be dropped |
| `GET /products/{name}/tenants` | tenants that have it, with limits and usage |
| `GET /tenants`, `POST /tenants`, `GET /tenants/{id}` | register and read tenants (`platform` is the products' own allowances) |
| `POST /tenants/{id}/claim`, `DELETE /tenants/{id}/claim` | make a new one-time claim link for the tenant's owner (body `{ "days": 14 }`, optional; the answer `{ "url", "expiresAt" }` is the only time the link is shown), or cancel it. `POST /tenants` already returns a `claim` object unless you send `"claim": false`. `409 tenant_has_people` once someone else is in. Needs `tenants:write` |
| `GET /tenants/{id}/signin` | how the tenant's people sign in: its LoginLink connection, the password owner (email, on or off, joined or not) and the claim link state |
| `PUT /tenants/{id}/signin` | connect the tenant's LoginLink organization: `credentialId` + `credentialSecret` (used once, not kept) or `clientId` + `clientSecret` of an app you registered; `admission` (default `approve`). Secrets are never returned |
| `POST /tenants/{id}/signin/organization` | create the organization in LoginLink with its first admin (`adminEmail`, `adminPassword`); needs the platform credential saved under Admin > LoginLink |
| `PUT /tenants/{id}/signin/admission`, `DELETE /tenants/{id}/signin` | choose who is let in; disconnect |
| `GET /tenants/{id}/people`, `PUT /tenants/{id}/people/{personId}` | list who signed in to the tenant's console; approve (`{ "status": "approved" }`) or remove (`"removed"`) |
| `PUT /tenants/{id}/status` | `Suspended` or `Active`; a suspended tenant's keys answer `403 tenant_suspended` |
| `POST /tenants/{id}/approve`, `POST /tenants/{id}/decline` | decide a self sign-up that is waiting (status `Review`) |
| `DELETE /tenants/{id}` | only when no databases are left |
| `GET /tenants/{id}/databases` | a tenant's databases |

**Allowances and developer keys** (`allocations`, `keys`)

| Call | What it does |
|---|---|
| `GET /tenants/{id}/allocations`, `POST /tenants/{id}/allocations` | list, or give a product with per-kind limits |
| `POST /tenants/{id}/products/{product}/link` | give a product with **no databases yet**: every kind it offers at 0. Already has it: nothing changes, `200` with `existed: true`; otherwise `201` with `existed: false`. Safe to repeat. **Never creates a key**: issue one with `POST /allocations/{id}/keys` when needed. Needs `links:write` (its own scope: it cannot set a real quota) |
| `GET /allocations/{id}` | one allowance with limits and usage per kind |
| `PUT /allocations/{id}/limits` | the most of each kind and the storage. A tenant's allowance: `0` = that kind is not allowed. A product's own allowance (tenant `platform`, DbManagement's built-in product included): `0` = keeps none of that kind and **still offers it**; all `0` is allowed; a new kind above `0` is added to what it offers. The built-in product can never go below its one platform database |
| `PUT /allocations/{id}/placement` | `""` (any host), `provider:Plesk` or `host:<id>` |
| `GET /allocations/{id}/keys`, `POST /allocations/{id}/keys`, `DELETE /keys/{keyId}` | developer keys |
| `POST /keys/{keyId}/regenerate` | a new secret for a developer key: same id and allowance; the old secret stops working at once; the new key is in the answer once. Send `expiresAt` for a new expiry (required once it has expired). A revoked key cannot be regenerated (`keys:write`) |

**Requests** (`requests`)

| Call | What it does |
|---|---|
| `GET /requests?status=pending` | pending (default), approved, denied or all |
| `POST /requests/{id}/decision` | `{ "approve": true, "note": "…", "more": 2 }`. Approving adds room for the kind asked for, never another kind |

**Databases** (`databases`, `secrets`)

| Call | What it does |
|---|---|
| `GET /databases`, `GET /databases/{id}` | every database, filtered by `tenant`, `product`, `state`, `engine`, `q` |
| `POST /allocations/{id}/databases` | create one for a tenant; the same limits apply |
| `POST /databases/{id}/delete` | lock it and keep it for the hold days. Body: `{ "confirm": "<name>" }` |
| `POST /databases/{id}/restore` | bring it back during the hold |
| `POST /databases/{id}/purge` | remove it permanently from its host. Body: `{ "confirm": "<name>" }`. **Cannot be undone** |
| `POST /databases/{id}/rotate` | new password (`secrets:write`) |
| `POST /databases/{id}/reveal` | the stored password; `{ "reason": "…" }` of 5+ characters (`secrets:write`) |
| `GET /databases/{id}/move-targets`, `POST /databases/{id}/move` | move to another host; gets a **new** user and password (`databases:write` and `secrets:write`) |

**Audit** (`audit`)

| Call | What it does |
|---|---|
| `GET /audit` | filter by `actor`, `tenant`, `product`, `category`, `action`, `result`, `from`, `to`, `q`; `format=csv` for a spreadsheet |
| `GET /audit/verify` | checks the hash chain |

## Confirmations for dangerous calls

Deleting and removing permanently ask for the database's exact name as `confirm`, as the admin pages do. When a product keeps deleted databases for **0 days**, a delete removes the database within about a minute and nothing can be restored, so the body must also say `"understand": true`. Without it the answer is `409 confirmation_required` and **nothing is deleted**.

## What is not in the API

The owner's own account and password, first-time setup, backup and restore of the platform database, and connecting LoginLink stay with a person at the console, on purpose.
