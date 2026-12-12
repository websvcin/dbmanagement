---
title: Engines
slug: /setup/engines
---

# Engines

An **engine** is the kind of database: MySQL, PostgreSQL, SQL Server or SQLite. The list is built into the product because each engine needs its own tested code. Others (for example Oracle) are not supported.

Under **Admin → Engines & providers** each engine is **Allowed** or **Blocked**:

- **Allowed**: people may ask for this kind of database.
- **Blocked**: nobody can create new ones; existing databases keep running.

**Only MySQL is allowed at the start.** Allow the others when you need them. Adding a SqLiteDb host offers to allow SQLite for you.

You can allow an engine before you have a host for it. It then shows **No host** until you add one.

## Status

| Status | Meaning | What to do |
|---|---|---|
| **Ready** | Allowed, a host for it exists, and the host is healthy | Nothing |
| **No host** | Allowed, but no server can create it yet | Add a host |
| **Host unhealthy** | A host exists but did not answer its last check | Open **Hosts** and test it |
| **Blocked** | Nobody can create new ones | Allow it |

## Which provider can create what

| | MySQL | PostgreSQL | SQL Server | SQLite |
|---|---|---|---|---|
| Database server | ✓ | ✓ | ✓ | — |
| Plesk | ✓ | ✓ | — | — |
| cPanel | ✓ | — | — | — |
| SqLiteDb | — | — | — | ✓ |

A product's allowance also lists which engines it may use, so one product can be limited to MySQL while another may use PostgreSQL too.
