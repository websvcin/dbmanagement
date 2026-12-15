---
title: The local owner
slug: /sign-in/local-owner
---

# The local owner

During setup you create one **local owner**: a user name and password, stored in the platform database with the password hashed. It signs in at `/dbmanagement/signin`.

The local owner is the **recovery path**: it always works, even if LoginLink is down or misconfigured, so you cannot lock yourself out. Five wrong passwords lock that name at that address for ten minutes, and every sign-in is audited.

You type it to sign in and to restore a backup. Other pages ask for it again only if you set a time limit with [`ConfirmMinutes`](../operations/configuration.md). It is the password for the **console**, not for any database.

## Forgot the password or user name

1. On the sign-in page choose **Forgot your password or user name?**, then **Write the code to the server**.
2. On the server, open `password-reset-code.txt` in the data folder (`App_Data/dbmanagement` by default). The code is also in the log.
3. Enter the code and a new password. You are signed in, and your user name is at the bottom of the menu.

The code works once, for 30 minutes. Only someone who can read the server's files or log can use this, so protect both. Browsers that are already signed in stay signed in, for up to eight hours after they were last used.
