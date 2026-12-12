---
title: Work with databases
slug: /guides/work-with-databases
---

# Work with databases

What can happen to a database after it is created, and where to do it.

| | Admin console | Tenant console | Tenant API | Platform API |
|---|---|---|---|---|
| Create | ✓ | ✓ | ✓ | ✓ |
| Delete and restore | ✓ | ✓ | ✓ | ✓ |
| Show the connection | ✓ | ✓ | ✓ | ✓ |
| Change the password | ✓ | — | ✓ | ✓ |
| Remove permanently now | ✓ | — | — | ✓ |
| Move to another server | ✓ | — | — | ✓ |
| Import an existing one | ✓ | — | — | ✓ |

## States

| State | Meaning |
|---|---|
| `Provisioning` | Queued: no host could be reached. It is tried again after 15 seconds, then less often up to every 15 minutes, 8 times in all |
| `Active` | Ready to use |
| `PendingDelete` | Deleted: locked, and kept until its hold ends. Can be restored |
| `Failed` | Could not be created. The reason is shown with it |

## Delete, and undo

Deleting **locks** the database, so nothing can connect, and keeps it for the product's hold period (14 days unless you chose another). Until then **Restore** (in the tenant console, **Undo delete**) brings it back as it was. After that it is removed for good. It counts against the allowance until it is removed.

A product can be set to keep deleted databases for **0 days**. Then a delete is final within about a minute, and every page and API asks for an extra confirmation first.

An **imported** database is never dropped from its server. DbManagement only stops managing it.

## Show a connection

Passwords are stored encrypted. To see one in the console you give a reason, prove it is you, and it is written to the audit log. Each person may do this 5 times an hour unless an admin changes that, or switches it off, under **Settings**.

The console can show the connection as **ADO.NET**, **JDBC**, a **URL** or **environment variables**.

## Change a password

**Rotate** makes a new password.

| On | The old password |
|---|---|
| MySQL 8 | keeps working for 10 minutes, so your product can switch over |
| Other MySQL versions, PostgreSQL, SQL Server, SqLiteDb | stops at once |
| Plesk, cPanel | not supported: change it in the panel |

The answer's `oldPasswordValidMinutes` says which happened.

## Move to another server

On a database's admin page, **Move** copies it to another host and switches over. It works between **two MySQL database servers** only, for databases with **plain tables**: one with views, triggers, stored routines or events is refused before anything changes.

- The database is locked while it is copied, so plan a short interruption.
- It gets a **new user and a new password**. The old connection stops working, and a `dbm.database.moved` webhook tells the product to read the new one.
- The old copy stays on the old server, locked. Remove it yourself once you are sure.

:::caution
Moving has not been used on a real server yet, only in tests. Make your own copy first.
:::

## Import existing databases

**Admin → Import** scans a host for databases DbManagement does not manage and lets you put one under a tenant's product. Nothing on the server is changed. Enter the database's user name too if you want to rotate its password later; DbManagement cannot know the current password.

## Sizes

On database servers and SqLiteDb, sizes are measured every 30 minutes (`SizeSampleMinutes`). Storage limits and the 80% warning use the last measurement, so a fast-growing database can pass its limit before it is noticed. A limit stops **new** databases; it does not stop writing to one that exists, except that each SQLite database gets a size cap when it is made. Plesk and cPanel databases are not measured.
