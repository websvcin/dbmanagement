---
title: Quota requests
slug: /tenants/quota-requests
---

# Quota requests

When a tenant or product needs a bigger allowance, it asks. A platform admin decides under **Admin → Quota requests**.

**Where requests come from**

- A tenant admin, in the tenant console: **Overview → Request databases…** for more databases of a product they have, or **Request a product** for one they do not have yet.
- A product, with `POST /api/v1/quota-requests` (more of one kind) or `POST /api/v1/product-requests` (a product the tenant does not have yet) and its developer key.

A platform admin can list and decide requests with the [Platform API](../api-reference/platform-api.md) (`GET /requests`, `POST /requests/{id}/decision`).

**What a request says.** **Request databases…** asks three things: which **product**, which **kind** of database (MySQL, SQLite and so on), and **how many**. Each kind is marked *You can create these now* or *Needs approval*, and one sentence shows what is being asked, for example "2 SQLite databases for CrudApi".

The system works out the rest:


- A kind the product already has: more databases of it (and more storage if the allowance has a storage limit).
- A kind it does not have yet: the same, and that kind becomes allowed for the product once approved.

**Request a product** asks only which product and why. Approving it gives access with no databases; those are asked for separately.

Each kind has its **own limit** on the allowance (for example 3 MySQL and 1 SQLite). Only engines the platform has allowed can be asked for. Through the API, a product sends the kind and how many more: `{ "engine": "SQLite", "more": 1, "reason": "…" }`.

**Seeing the answer.** The console has a **Your requests** table showing Waiting, Approved or Declined (with the admin's note).

Approving changes the allowance at once (databases, storage and engines). The product is told with a `dbm.quota.approved` or `dbm.quota.denied` webhook. You can also change a limit yourself at any time on the tenant's page.

**Warning at 80%**: when an allowance passes 80% of a limit, one `dbm.quota.warning` webhook is sent, and `GET /api/v1/allocation` shows `"warning": true`.

**A request is for one kind, and approving it opens that kind only.** The request says which kind and how many more of it, for example "+1 SQLite". Approving adds room for SQLite alone: the allowance then reads "MySQL 3, SQLite 1", and MySQL stays at 3. A database of a kind that is full is refused ("MySQL limit reached") even when another kind still has room, so asking for a cheap kind can never be used to get a costly one. The admin may approve fewer than asked (change the number next to Approve) but cannot approve a different kind. To change limits directly, use **Set quota** on the tenant page, which has a number for each kind (0 means not allowed).

**What a product offers.** A product offers a set of kinds (for example MySQL and SQLite). Admins edit that set on the **Products** page (**Kinds offered → Change**). The Request pop-up lists those kinds for the product, and a tenant can only ask for one of them. A tenant does **not** get every offered kind, and each approved kind has its own number. The tenant's allowance lists exactly what was approved, and only those kinds can be created.

**Only kinds that can really be provisioned.** A kind is available to ask for, to give to a tenant, or to newly offer on a product only when the platform allows it **and** at least one host for it passed its last test. Otherwise the Request pop-up does not list it, and an admin trying to give or offer it is told "There is no working host for SQLite. Add one under Hosts first." A kind that was already offered but has lost its working host is marked in the product's Kinds offered pop-up.
