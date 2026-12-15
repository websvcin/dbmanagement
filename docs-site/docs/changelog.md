---
title: Changelog
slug: /changelog
---

# Changelog

## 0.1.0-alpha.2

- The root address shows a public page that says what DbManagement is and leads to setup, sign-in or the console. It also works while the platform database is down. Turn it off with `HomePage`.
- **Forgot your password?** on the sign-in page resets the local owner's password with a one-time code that only someone with access to the server can read.
- Pages with keys and passwords no longer ask for your password again while you are signed in, and people who sign in through LoginLink no longer have to do so within 15 minutes. Restoring a backup still asks the local owner. Set `ConfirmMinutes` to bring a time limit back; `0` asks every time.
- Carries its own description for SuiteApp.

## 0.1.0-alpha.1

The first public pre-release.

**Databases**
- Create MySQL, PostgreSQL, SQL Server and SQLite databases, each with its own user and password.
- Reach servers by an admin login, Plesk, cPanel or a SqLiteDb service.
- Queue a create when no host answers, and finish it when one does.
- Delete with a hold period and undo, rotate passwords, import existing databases, move between two MySQL database servers.

**Products and tenants**
- A limit for each kind of database, and for storage, per tenant and product.
- Quota and product requests that an admin approves.
- Claim links to hand a tenant to its owner, and optional public sign-up.

**APIs**
- A tenant API with developer keys and a platform API with scoped platform keys.
- Safe repeats, rate limits, signed webhooks, OpenAPI files, Swagger and documentation inside the product.

**People**
- A local owner, sign-in through LoginLink, admission rules, auditors.
- An audit log that shows if it was altered.

**Running it**
- A setup wizard, daily backups with restore, and recovery when its own database is lost.

### Known limits

- Tested with simulated MySQL, PostgreSQL, SQL Server, Plesk, cPanel and LoginLink servers. SQLite is tested against a real SqLiteDb.
- Plesk and cPanel databases cannot have their password changed or size measured.
- Plesk creates MySQL and PostgreSQL only; cPanel creates MySQL only.
- Moving works only between two MySQL database servers, for databases with plain tables.
- A MySQL or SqLiteDb platform database is exported in backups, but has no restore button.
