---
title: Tenant console
slug: /console/tenant-console
---

# Tenant console

For a tenant's own people. They sign in at `/dbmanagement/console/signin?tenant=<id>` and see **only their own** databases. Everyone a tenant lets in is one of its admins.

| Page | What they can do |
|---|---|
| **Overview** | See what they use against each limit, create a database, show a connection, delete and undo, and ask for a product or for more databases |
| **API keys** | [Make, regenerate and revoke](../tenants/developer-keys) keys for their own products, unless you switched that off |
| **Webhooks** | Add an address that is told when something happens, and see the latest deliveries. See [Webhooks](../api-reference/webhooks) |
| **People** | Approve or remove colleagues, and switch password sign-in off once LoginLink is connected |
| **Sign-in** | Connect their own LoginLink organization |

## How a tenant gets in

| Way | How |
|---|---|
| **Claim link** | You register the tenant and send its owner a [one-time link](../tenants/tenants-and-allowances#handing-a-tenant-to-its-owner-claim-link). They choose an email and password, or use LoginLink |
| **Self sign-up** | The customer [registers themselves](../tenants/self-sign-up), if you open it |
| **LoginLink** | Once the tenant's organization is connected, its people sign in there and are admitted by [your rule](../sign-in/roles-and-admission) |

## What a tenant cannot do

- See another tenant, or learn that it exists.
- Raise its own limits. It can ask; you decide.
- Choose the server a database goes on. It chooses the kind; [you choose the place](../tenants/tenants-and-allowances#where-the-databases-go-place-on).
- Remove a database from its server at once, unless you set the product to keep deleted databases for 0 days.

A suspended tenant, and a person who was removed, lose access at their next click.

:::note
Being a platform admin does not open a tenant's console. To see what a tenant sees, register a test tenant and open its claim link in a private window.
:::
