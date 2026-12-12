---
title: Security
slug: /operations/security
---

# Security

| Asset | Protection |
|---|---|
| Database passwords | AES-256-GCM with the master key. Shown once; later reads are audited and need a scope (API) or a reason and your password (console). Never in logs, lists, webhooks or the audit log. |
| Developer and platform keys | Only a SHA-256 hash is stored. A platform key holds only the permissions you tick, and cannot create a stronger one. |
| Webhook secrets, LoginLink secrets, host credentials | Stored encrypted. |
| Audit log | Append-only and hash-chained: an edit or a gap is found by the integrity check. |

## Isolation

Tenants are separated by construction: a key belongs to one allowance; another allowance's data answers `404`. The tenant console takes the tenant from the sign-in, never from the address.

## Webhooks

https only, to public addresses. Private, loopback and link-local addresses are refused when registering and again at connection time; redirects are not followed.

## What you must do

- Keep the data folder and the master key private. Prefer `DbManagement__MasterKey` from a secret store.
- Serve over https and configure forwarded headers behind a proxy.
- Give DbManagement its own account on each database server, not root, sa or postgres, so you can limit where it connects from and switch it off by itself.
- Do not enable `WebhookAllowPrivate` or `LoginLinkAllowHttp` in production.

## Known limits

- Nothing here has had an independent security audit.
- Rate limits are counted in memory, per running copy of the app.
- Removing a person does not stop a key they made. Revoke the key too.

## Report a problem

Please do not open a public issue for a security problem. Write to the maintainer through the contact link on the package's [nuget.org page](https://www.nuget.org/packages/WebSvc.DbManagement).
