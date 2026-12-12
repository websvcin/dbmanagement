---
title: API overview
slug: /api-reference/overview
---

# API overview

This page is the **tenant API**: what a tenant's own product does. Base address: `https://your-app/dbmanagement/api/v1`. Authenticate every call with a developer key: `Authorization: Bearer dbk_live_…`.

Everything a platform admin does in the admin pages (products, tenants, allowances, keys, requests, hosts, audit) is in the separate [Platform API](./platform-api.md), with its own key.

The machine-readable description is served by the product itself at `/dbmanagement/openapi/v1.json`, with Swagger UI at `/dbmanagement/swagger` and documentation at `/dbmanagement/docs`.

For code to paste, see [Call the API from C# or curl](../guides/call-the-api).

## A first call

```bash
curl -X POST https://your-app/dbmanagement/api/v1/databases \
  -H "Authorization: Bearer dbk_live_xxxxxxxx.yyyyyyyy" \
  -H "Idempotency-Key: 7c1f0f6e-orders-db" \
  -H "Content-Type: application/json" \
  -d '{ "engine": "MySQL", "purpose": "reports" }'
```

The answer (`201`) has the connection **including the password, once**. Store it in your secret store. Read it again with `GET /databases/{id}/connection` (needs the `connection:read` scope; audited) or rotate it.

If no host is healthy the answer is `202` with an `operation` id: the database is created when a host recovers. Poll `GET /databases/{id}` until `state` is `Active`, or take the `dbm.database.ready` webhook.

## Idempotency, limits and paging

- **Idempotency-Key** on `POST /databases`: the same key and body returns the first answer for 24 hours (`Idempotent-Replay: true`). The same key with a different body is `422`.
- **Rate limit**: 120 calls per minute per key by default. Every answer has `X-RateLimit-Limit` and `X-RateLimit-Remaining`; over the limit you get `429` with `Retry-After`.
- **Paging**: `GET /databases?limit=50&cursor=…`, newest first. Filter with `state` and `engine`.

## Calls

| Call | What it does |
|---|---|
| `POST /databases` | Create a database |
| `GET /databases`, `GET /databases/{id}` | List and read (never the password) |
| `DELETE /databases/{id}` | Move to pending delete (locked, kept for the hold period). If the product keeps deleted databases for 0 days it is refused with `409 confirmation_required` unless you add `?understand=true` |
| `POST /databases/{id}/restore` | Bring it back during the hold |
| `POST /databases/{id}/credentials/rotate` | New password (needs `connection:read`). `oldPasswordValidMinutes` says how long the old one still works: 10 on MySQL 8, otherwise 0 |
| `GET /databases/{id}/connection` | The connection with its password (needs `connection:read`; audited) |
| `GET /operations/{id}` | A queued create |
| `GET /allocation` | Your limits and usage, for each kind, and the 80% warning |
| `GET /allocations` | Every product this tenant has, with limits and usage per kind |
| `POST /quota-requests`, `GET /quota-requests` | Ask for more room: `{ "engine": "MySQL", "more": 2, "reason": "…" }` (the older new-totals form still works) |
| `DELETE /quota-requests/{id}`, `DELETE /product-requests/{id}` | Take back a request that is still waiting (kept in the history as declined, with a note) |
| `GET /products` | Products you can ask for, and the kinds each offers (only kinds with a working host) |
| `POST /product-requests`, `GET /product-requests` | Ask for a product you do not have yet |
| `POST /webhooks`, `GET /webhooks`, `DELETE /webhooks/{id}`, `GET /webhooks/deliveries` | Webhooks |
