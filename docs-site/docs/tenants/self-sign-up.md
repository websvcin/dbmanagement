---
title: Tenant self sign-up
slug: /tenants/self-sign-up
---

# Tenant self sign-up

A platform admin can let customers create their own tenant. **LoginLink is part of signing up**: there is no way to sign up first and connect sign-in later, and a tenant cannot be used until someone has signed in through its own LoginLink organization.

## For the platform admin

Under **Admin → Settings → Tenant sign-up**:

| Setting | Meaning |
|---|---|
| **Open sign-up** | Turns the public form at `/dbmanagement/signup` on or off. Off by default. |
| **Starter allowance** | The product, number of databases, storage (MB, `0` = no limit) and engines a new tenant gets. Only products that serve many customers can be chosen. |
| **Approval** | When on (recommended), a platform admin must approve each new tenant after its first sign-in. |
| **LoginLink address** | The only LoginLink server a sign-up may use. It starts as the one you connected. It is fixed so that a public form cannot make your server call addresses that strangers choose. |

Waiting sign-ups are listed on **Admin → Tenants → Sign-ups waiting**. A sign-up nobody finishes within 24 hours is removed. Each address may sign up 5 times an hour, and at most 50 sign-ups can wait at once.

## What the customer does

1. Enters their organization name and a contact email.
2. Either **creates one for them** (offered only when you saved a platform credential: the contact email becomes the first admin, with a password they choose), or names their **LoginLink organization** and pastes a **Management API credential** of it with the *Register apps* right. DbManagement registers itself as an app there and does not keep the credential. (Or they paste the client ID and secret of an app they registered.)
3. Is sent to LoginLink and signs in. **The first person to sign in becomes the tenant's administrator.** Nobody else can claim the sign-up.
4. If approval is on, waits for a platform admin. Otherwise the tenant is active at once, with its starter allowance.

Until step 3 nothing is usable: no console, no developer keys, no databases, and nothing is created on your database servers.

## Where people find it

The front page at `/dbmanagement/signin` has three doors: **I run the platform**, **I am a customer** (they enter their account id and continue to their organization's LoginLink) and **I am new here** (the sign-up form, shown only while sign-up is open).

## Why LoginLink is mandatory

The tenant's console, its people and their roles all depend on its own LoginLink organization. Making it part of sign-up means a tenant is never left half set up, and that access is tied to LoginLink from the first minute.
