---
title: Hosts and providers
slug: /setup/hosts-and-providers
---

# Hosts and providers

A **host** is a real server where databases are created. Without at least one host, automatic creation is off: requests get a clear "no host" answer and nothing is created.

Add a host under **Admin → Hosts**. Choose what you are connecting:

## Plesk

DbManagement signs in to Plesk's API with either a **secret key** (recommended) or the **Plesk user name and password**.

- **Secret key**: *Tools & Settings → API Keys* (older: *Remote API → Secret keys*) → create one and copy it. Limit it to this server's address if you can.
- **Webspace id**: the numeric id of the subscription the databases are created in.
- **Port**: usually 8443.

## cPanel

An **API token** for the cPanel account: *Security → Manage API Tokens → Create*. Port usually 2083. cPanel creates MySQL only.

## Database server (Standalone)

An **admin account on the database server** that can create databases and users. Prefer a dedicated account over root, sa or postgres:

| Engine | Rights |
|---|---|
| MySQL | All privileges, with `GRANT OPTION` |
| PostgreSQL | a role with `CREATEDB` and `CREATEROLE` |
| SQL Server | a login in the `dbcreator` and `securityadmin` server roles |

For MySQL:

```sql
CREATE USER 'dbm'@'%' IDENTIFIED BY 'a long password';
GRANT ALL PRIVILEGES ON *.* TO 'dbm'@'%' WITH GRANT OPTION;
```

Each new database's user gets all rights on that one database, and MySQL lets an account hand on only rights it holds itself. Replace `%` with the address of the server DbManagement runs on.

For PostgreSQL:

```sql
CREATE ROLE dbm WITH LOGIN CREATEDB CREATEROLE PASSWORD 'a long password';
```

**Address your products connect to** (under *Advanced*): set it when your products reach the server at a different address than DbManagement does, which is common in Docker.

## The test

A host is saved only if it passes a real test: DbManagement creates a small probe database with its own user, then removes it. A key or login limited to one subscription may be refused the panel's status check yet still pass the real test; that is shown as a note.

## One-click sign-in to the panel

On a Plesk or cPanel host, **Sign in to Plesk (or cPanel) automatically** opens the panel already signed in:

- **Plesk**: DbManagement asks Plesk for a one-time session with the secret key or login it already holds, and sends your browser to it, landing on the databases page of the webspace.
- **cPanel**: an account's API token cannot open a session, so add a **WHM** login (root or a reseller) with an API token when you add or edit the host. It is stored encrypted and used only for this button.
- **Database servers** have no panel. You can add the address of phpMyAdmin, Adminer or pgAdmin to get a link to it; DbManagement cannot sign you in there.

Before it opens, you confirm your DbManagement password (or, if you signed in through LoginLink, you must have signed in within the last 15 minutes). Every use is recorded in the audit log. The saved credentials never reach your browser, only the one-time session address does.

## SqLiteDb

A **SqLiteDb** host is a service that holds SQLite databases ([SqLiteDb docs](https://websvcin.github.io/sqlitedb/)). Choose **SqLiteDb** in the first-run wizard or when you add a host, and enter:

- **Server address:** the service address including its root path, for example `https://data.example.com/sqlitedb`. Leave the port as it is.
- **Admin token:** an `sla_…` token from SqLiteDb (make one named *DbManagement* under its **Developers** page). It is stored encrypted and never given to products.
- Optionally, under the advanced section, **Address your products connect to**, if products reach SqLiteDb under a different name.

The host test reaches the service, signs in with the token, creates a probe database and its key, and removes both. In the first-run wizard, the review page has a tick, **Also allow SQLite**; later, allow the **SQLite** engine under **Engines & providers** (it starts blocked).

For each SQLite database DbManagement creates, on SqLiteDb: a **folder named after the product**, a **note** with the product and tenant, a **size cap** from the remaining storage allowance, and a **write key** named after the product. The product is handed that **key** (not the database's main token) as `Url=…;Token=slk_…;`. **Make a new token** gives the key a new secret (the old one stops at once), deleting locks the database for the hold period, restoring unlocks it, and purging deletes the file. See [Use it with DbManagement](https://websvcin.github.io/sqlitedb/guides/use-with-dbmanagement).

## What each provider can do

| | Create and delete | Change password | Measure size | Find existing databases |
|---|---|---|---|---|
| Database server | ✓ | ✓ | ✓ | ✓ |
| Plesk | ✓ (MySQL, PostgreSQL) | not yet | not yet | ✓ |
| cPanel | ✓ (MySQL) | not yet | not yet | ✓ |
| SqLiteDb | ✓ (SQLite) | ✓ (a new token) | ✓ | ✓ |
