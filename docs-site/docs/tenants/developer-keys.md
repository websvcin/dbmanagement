---
title: Developer keys
slug: /tenants/developer-keys
---

# Developer keys

A **developer key** lets one product ask DbManagement for databases within one allowance. It looks like `dbk_live_xxxxxxxx.yyyy…`.

- Issue it on the tenant's page, under the allowance. It is **shown once**; only a hash is stored.
- A key has **scopes**. By default it can create, list and delete databases. The `connection:read` scope also lets it read a database's connection (including the password) and rotate it; every read is audited.
- **Revoke** a key to stop it at once.
- A key only ever sees its own allowance's databases. Another allowance's databases answer `404`, exactly like missing ones.

Use it as `Authorization: Bearer dbk_live_…`. Keep it in the product's secret store, never in source control.

The platform's own built-in product takes no keys.

## Tenants make their own keys (to automate their work)

A tenant's admins do not have to ask you for a key. In the tenant console, **API keys** lists their products and lets them:

- **Make a key** for a product, choosing when it expires (30 days, 90 days, a year, never, or a date of their own).
- **Regenerate** a key: a new secret for the same key id. The old secret stops working at once, so whatever uses it must be given the new one. A revoked key cannot be regenerated.
- **Revoke** a key.

A key made this way is the same kind of key as one you issue: it belongs to **one product's allowance**, so every limit (databases, storage, kinds, placement) still applies to everything it does, and it can never see another tenant's data. There is no limit on how many active keys a product can have. The page shows a first call to try. Creating or regenerating needs a recent sign-in (within 15 minutes, as for showing a password), and every step is in the audit log under the person who did it.

You decide whether tenants may do this: **Admin > Developers > Tenants making their own keys**. It is on by default. Switching it off stops tenants making new keys; keys already made keep working until revoked, and tenants can still regenerate and revoke them. You can still issue, regenerate (on the tenant's page, or `POST /keys/{keyId}/regenerate` on the platform API) and revoke keys for any tenant.
