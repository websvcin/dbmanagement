---
title: Webhooks
slug: /api-reference/webhooks
---

# Webhooks

Register an https address with `POST /webhooks`. You get a **secret** once. Each event is a JSON POST; answer with any `2xx`. Failed deliveries are retried up to 6 times (1 min, 5 min, 30 min, 2 h, 12 h). Your address has 15 seconds to answer, and redirects are not followed. Addresses on private networks and plain http are refused. An allowance can have 5 webhooks.

```text
POST /your/hook
Dbm-Event: dbm.database.ready
Dbm-Delivery: dlv_…
Dbm-Signature: t=1760000000,v1=9f2c…

{ "id": "evt_…", "type": "dbm.database.ready", "createdAt": "…", "data": { "databaseId": "db_…", "name": "…" } }
```

## Verify the signature

Compute `HMAC-SHA256(secret, t + "." + rawBody)` as lowercase hex, compare it to `v1` in constant time, and reject if `t` is more than 5 minutes old. Events can arrive more than once or out of order: use `id` to de-duplicate.

```csharp
var expected = Convert.ToHexString(new HMACSHA256(Encoding.UTF8.GetBytes(secret))
    .ComputeHash(Encoding.UTF8.GetBytes($"{t}.{rawBody}"))).ToLowerInvariant();
var ok = CryptographicOperations.FixedTimeEquals(Encoding.ASCII.GetBytes(expected), Encoding.ASCII.GetBytes(v1));
```

## Events

`dbm.database.created`, `dbm.database.ready`, `dbm.database.failed`, `dbm.database.deleted`, `dbm.database.restored`, `dbm.database.purged`, `dbm.database.credentials_rotated`, `dbm.database.moved`, `dbm.quota.approved`, `dbm.quota.denied`, `dbm.quota.warning`. Payloads never contain passwords.
