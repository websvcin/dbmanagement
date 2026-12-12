---
title: Platform database
slug: /setup/platform-database
---

# Platform database

DbManagement's own data lives in its **platform database**: hosts and their credentials (encrypted), tenants, allowances, developer keys, the list of databases, the audit log, settings and the administrator.

| Kept in the **bootstrap file** (data folder) | Kept in the **platform database** |
|---|---|
| Whether setup is finished | Hosts and their credentials (encrypted) |
| Where the platform database is (encrypted) | Tenants, allowances, keys, databases |
| The master key, unless you set one | The audit log, settings, the administrator |

## SQLite, MySQL or SqLiteDb

- **A file on this server (SQLite)** is a single file. Nothing to set up. Fine for one instance, and the best default.
- **MySQL** (created for you on a MySQL host, or one you run) is needed for several instances, and for sharing the data across servers.
- **A database on SqLiteDb** makes DbManagement's own database on a SqLiteDb service. Setup asks for the service's address and its admin token, tests them, then creates the database in a folder called `dbmanagement`. The admin token is used once and is kept only until setup finishes; after that only the new database's own token is kept, encrypted. Backups are a JSON copy of the rows, as for MySQL. The database is listed under **Databases** as the built-in product *DbManagement* (when the host from the hosting step is the SqLiteDb service that holds it; otherwise it is listed at the next start once that service is a host).

Know the trade-offs of the SqLiteDb choice: every page reads its data over the network, one request per query, so it is slower than a local file; if SqLiteDb is stopped, DbManagement stops too; and the database appears in SqLiteDb's own portal, where deleting it would break DbManagement. For a single instance, the local file is the better choice.

## Several running copies

If you run more than one copy of the app, use MySQL. See [Self-hosting](../operations/self-hosting).

## Protected

When the platform database was created on a host, it is listed under **Databases** as the built-in product *DbManagement* so you can see where it is and how large it is. It cannot be deleted, purged or rotated from the console or API. Showing its password needs a reason and your sign-in password again, and is audited.
