---
title: The local owner
slug: /sign-in/local-owner
---

# The local owner

During setup you create one **local owner**: a user name and password, stored in the platform database with the password hashed. It signs in at `/dbmanagement/signin`.

The local owner is the **recovery path**: it always works, even if LoginLink is down or misconfigured, so you cannot lock yourself out. Five wrong passwords lock that name at that address for ten minutes, and every sign-in is audited.

Anything that shows or changes a database password asks for this password again. It is the password for the **console**, not for any database.

:::caution
There is no "forgot password". Keep it in a password manager.
:::
