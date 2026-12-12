---
title: Sign-in with LoginLink
slug: /sign-in/loginlink
---

# Sign-in with LoginLink

DbManagement signs people in through [LoginLink](https://websvcin.github.io/loginlink/) (Authorization Code with PKCE). It has its own small client and shares no code with other products.

## Connect it (platform staff)

Open **Admin → LoginLink**. Four steps:

1. **LoginLink address**: filled in from your configuration (setting `DbManagement:LoginLinkAddress`) or from what you connected before; press **Change** to use another.
2. **Which organization**: choose **the main organization** (the platform root) or **a specific organization** and enter its short name. The short name is in the address of its sign-in page (`https://login.example.com/acme/…`).
3. **A credential**: in LoginLink open **Console → API Access → New credential**, tick **Register apps** and **Manage connectors**, create it, and copy the client ID and secret (shown once).
4. **Who may sign in** once connected.

DbManagement then registers itself as an app, with the right return address, switches on a sign-in method for it, and keeps only that app's own client ID and secret, encrypted. The credential you pasted is used once and forgotten.

**Manual instead:** register an app in LoginLink yourself, with the return address the page shows (`https://your-app/dbmanagement/auth/callback`), and paste its client ID and secret under **Manual: I already registered the app**.

LoginLink is **optional**. Without it, the local owner runs the platform, and tenants sign in with the email and password they set through a claim link.

You do **not** need a LoginLink *platform* credential to sign your own admins in. A platform credential (**Admin → Platform Settings → Platform API Access → New credential**, tick *Create tenants*) is optional: save it **once** on the same page and DbManagement can create a LoginLink organization, with its app, for every new tenant without asking again. It is stored encrypted and never shown.

## Per tenant

Each tenant links **its own** LoginLink organization on its page (connect an existing one, or create one with a platform credential). People of one tenant's organization cannot sign in to another tenant.

## After sign-in

Signing in proves who someone is; **admission** decides whether they get in. See [Roles and admission](./roles-and-admission).
