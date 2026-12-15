---
title: Admin console
slug: /console/admin-console
---

# Admin console

For the people who run the platform, at `/dbmanagement/admin`. An **auditor** sees most pages and can change nothing.

| Page | What it is for |
|---|---|
| **Overview** | Counts, unhealthy hosts, what **needs attention** (waiting requests, sign-ups and people, databases about to be removed), which tenants are near their limits, and where the databases are |
| **Databases** | Every database, with search and filters. Open one to [show, rotate, move, restore or remove it](../guides/work-with-databases) |
| **Tenants** | Your customers. Open one for its products, limits, keys, databases and sign-in. See [Tenants and allowances](../tenants/tenants-and-allowances) |
| **Products** | The applications that ask for databases, what each offers, and who has it. See [Products](../tenants/products) |
| **Engines & providers** | Allow or block a kind of database or a way in. See [Engines](../setup/engines) |
| **Hosts** | Your servers: add, test, edit, and open the server's own panel. See [Hosts and providers](../setup/hosts-and-providers) |
| **Quota requests** | Approve or decline what tenants ask for. See [Quota requests](../tenants/quota-requests) |
| **Import** | Bring [existing databases](../guides/work-with-databases#import-existing-databases) under management |
| **Audit log** | Who did what, and when. Filter it, check that nobody altered it, and export up to 5,000 rows as CSV |
| **People** | Approve or remove staff who sign in through LoginLink |
| **LoginLink** | Connect [LoginLink](../sign-in/loginlink) and choose who is let in |
| **Developers** | Platform keys for scripts, and whether tenants may make their own keys. See [Platform API](../api-reference/platform-api) |
| **Settings** | Who may see passwords and how often, backup and restore, and [self sign-up](../tenants/self-sign-up) |

## The order that works

1. **Hosts**: add a server. Nothing can be created without one.
2. **Engines & providers**: allow the kind of database it makes. Only MySQL is allowed at the start.
3. **Products**: register the application that will ask.
4. **Tenants**: register a customer, then **+ Give a product**, then **+ Issue a key**.

After that the product works by itself through the [API](../api-reference/overview).

## When it asks for your password again

Normally it doesn't. While you are signed in you can make and renew keys, show or change a database password, open a server's panel and move a database. Anyone who uses your unlocked screen can do the same, so lock your computer or sign out when you leave it.

To be asked again after a while, set [`ConfirmMinutes`](../operations/configuration.md). The local owner then types the sign-in password; someone who signed in through LoginLink signs out and in again.

Restoring a backup always asks the local owner for the password.
