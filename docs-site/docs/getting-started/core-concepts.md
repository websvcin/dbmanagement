---
title: Core concepts
slug: /getting-started/core-concepts
---

# Core concepts

| Term | Meaning |
|---|---|
| **Platform database** | Where DbManagement keeps its own data (hosts, tenants, keys, audit log, the administrator). A SQLite file, a MySQL database, or a database on SqLiteDb. Not where your customers' databases go. |
| **Host** | A real server where databases are created. |
| **Engine** | The kind of database: MySQL, PostgreSQL, SQL Server or SQLite. |
| **Provider** | How DbManagement reaches a host: **Standalone** (admin login to the database server), **Plesk**, **cPanel**, or **SqLiteDb** (a service that holds SQLite databases). |
| **Product** | An application that asks for databases, for example CrudApi. |
| **Tenant** | One of your customers or teams. Optional: a product can also keep databases for itself. |
| **Allowance** (allocation) | How much one product may use for one tenant (or for itself): number of databases, storage, engines. |
| **Developer key** | A secret (`dbk_live_…`) that lets one product ask for databases within one allowance. Shown once. |
| **Platform key** | A secret (`dba_live_…`) that lets a script run the platform, as far as its permissions allow. |
| **Claim link** | A one-time address that hands a new tenant to its owner. |
| **Product-level database** | A database a product keeps for itself, with no tenant. |
| **Hold** | How many days a deleted database is kept, locked, before it is removed for good. |

## Names

By default databases are named `{product}_{tenant}_{purpose}`, for example `crudapi_acme_reports`, or `{product}_{purpose}` for a product's own. A product can choose another pattern when it is registered (see [Products](../tenants/products)). The tenant id becomes part of the name and cannot change later.

## Limits

An allowance limits the **number of databases of each kind** (for example 3 MySQL and 1 SQLite) and the **storage** they share. A storage limit of `0` means no limit. A database waiting to be purged still counts until it is purged.
