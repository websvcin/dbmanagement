---
title: Roles and admission
slug: /sign-in/roles-and-admission
---

# Roles and admission

## Roles

| Role | Who | Can |
|---|---|---|
| `dbm-admin` | Platform admin | Everything in the admin console |
| `dbm-auditor` | Platform auditor | Look at the overview, databases, tenants, products, hosts, engines, requests and the audit log; never change anything, never see a password |
| `dbm-tenant-admin` | A tenant's admin | Their tenant console: databases, people, webhooks, quota requests |
| `dbm-tenant-viewer` | No longer used | Everyone a tenant lets in is its admin |

## Admission

Who is let in after LoginLink:

| Mode | Meaning |
|---|---|
| **Only people I approve** (default) | Nobody gets in until an admin approves them on the *People* page |
| **LoginLink tenant admins** | Tenant admins of the LoginLink organization are let in as admins |
| **By role** | Anyone holding a `dbm-*` role in LoginLink |
| **Anyone in the organization** | Tenants only, as tenant admins |

Removing someone takes effect at their next click, and they stay out, whatever the mode, until an admin approves them again. Tenants see only their own data: the tenant comes from the sign-in, never from the address.
