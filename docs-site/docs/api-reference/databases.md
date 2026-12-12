---
title: Databases
slug: /api-reference/databases
---

# Databases

## Create

`POST /databases`

```json
{ "engine": "MySQL", "purpose": "reports" }
```

`purpose` is 2 to 24 letters, digits, spaces, hyphens or underscores, starting with a letter. The database is named `{product}_{tenant}_{purpose}`.

**201 Created**

```json
{
  "id": "db_2k2wim0cb9ms", "name": "crudapi_acme_reports", "engine": "MySQL", "state": "Active", "createdAt": "2026-11-04T10:00:00.000Z",
  "connection": { "host": "db.internal", "port": 3306, "database": "crudapi_acme_reports", "user": "u_crudapi_acme_ab12", "password": "…", "connectionString": "Server=…" }
}
```

**202 Accepted** when no host is healthy: `{ "id": …, "state": "Provisioning", "operation": "op_…" }`.

## States

`Provisioning` (queued) → `Active` → `PendingDelete` (locked, restorable) → purged. `Failed` if it could not be created.

## Delete and restore

`DELETE /databases/{id}` answers `202` with `purgesOn`. Until then `POST /databases/{id}/restore` brings it back. After the hold period the platform removes it for good, automatically. If the product keeps deleted databases for 0 days, `purgesOn` is now and the database is dropped from its host within about a minute, with nothing to restore.

## Rotate

`POST /databases/{id}/credentials/rotate` sets a new password and returns it once. On MySQL 8 the old password keeps working for 10 more minutes. Not available on Plesk and cPanel hosts (`rotate_unsupported`).

## Connection formats

`GET /databases/{id}/connection?format=` accepts `ADO.NET` (default), `JDBC`, `URL` and `Environment`.

## Moving a database

A platform admin can move a database to another host from its page in the console (not through the API). It works between two MySQL database servers. The product loses access while it runs, the new host gives a **new user and password**, and a `dbm.database.moved` webhook tells the product to read the connection again with `GET /databases/{id}/connection`. The old database is left on the old server, locked.
