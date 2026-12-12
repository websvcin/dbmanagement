---
title: How it works
slug: /getting-started/how-it-works
---

# How it works

```text
 Product (CrudApi)            DbManagement                          Your server
 ─────────────────            ─────────────────────────────         ───────────────
 POST /databases  ─────────▶  checks the key and the allowance
 (developer key)              picks a healthy host that can
                              create the engine           ─────────▶  creates the database
                                                                       and its own user
 ◀─────────────────────────   returns the connection (once)
 connects directly to the database; DbManagement is not in the data path
```

1. **A product asks** for a database with its developer key: an engine (for example MySQL) and a purpose (for example `reports`).
2. **DbManagement checks**: the key is valid, the engine is allowed for that tenant and platform, and the allowance has room.
3. **It picks a host**: a server that can create that engine and answered the last time it was used or tested. If several can, the one with the fewest databases is used, unless you tied the tenant to a host.
4. **The host creates** the database with its own user. DbManagement stores the password encrypted and returns the connection **once**.
5. **If no host answers**, the request is accepted (`202`) and finished when one recovers.

The product then connects to its database directly. DbManagement is never in the data path.

## Three things must line up

| Piece | What it is | Where you set it |
|---|---|---|
| **Engine** | The kind of database: MySQL, PostgreSQL, SQL Server, SQLite | *Engines & providers*: allow or block |
| **Provider** | The way in to a server: a database server, Plesk, cPanel or SqLiteDb | Built in; you can block one |
| **Host** | A real server you add, with its login | *Hosts* |

A request for MySQL works only when MySQL is allowed, a provider that can create MySQL is allowed, and a healthy host exists. With no host, nothing can be created.
