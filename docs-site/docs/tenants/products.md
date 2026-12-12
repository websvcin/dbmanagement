---
title: Products
slug: /tenants/products
---

# Products

A **product** is an application that asks DbManagement for databases. Register each one under **Admin → Products**.

| Setting | What it means |
|---|---|
| **Name** | 2 to 24 letters or digits. It is the first part of every database name. |
| **Who does it serve?** | **Many customers**: each customer (tenant) gets its own allowance. **One customer**: no tenants; the product only has its own databases. |
| **Databases it keeps for itself** | The *product-level* allowance: databases that belong to the product, not to a customer. Use `0` if the product only has tenant databases. |
| **Storage limit** | In MB. `1024` is 1 GB. Tick **No storage limit** for no limit. |
| **Deleted databases are kept** | `0`, `7`, `14` or `30` days. A deleted database is locked, not removed, until this time is up. |
| **How databases are named** | A preset (for example `crudapi_acme_reports` or `acme_reports`, or with a random ending) or your own pattern from `{product}`, `{tenant}`, `{purpose}`, `{rand}`. It must include `{purpose}`, and `{tenant}` for many customers. Changing it later does not rename existing databases. |
| **Engines** | Which kinds of database the product offers. |

## Product-level or tenant?

Use a **tenant allowance** for databases that belong to one customer. Use the **product-level allowance** for databases the product itself needs: its shared database, or its own configuration.

The *DbManagement* product is built in. It lists the platform database and takes no developer keys.

## Who has a product (with many tenants)

The **Products** page lists products with a search box and pages of 25, so it stays quick with hundreds or thousands of products. Each product row shows how many customer tenants have it and how many of their databases are in use. **Who has it** opens a page for that product listing its tenants, searchable by tenant name and paged, with each tenant's usage, kinds and placement. To give the product to one more tenant, type part of its name under **Give it to a tenant** and press the button beside it.

## Delete a product

**Delete** on the Products page removes a product nobody uses, with its keys. It is refused while a tenant has it or any database belongs to it, even a deleted one still being kept.

## Kinds a product offers

On the **Products** page, the **Kinds offered** column lists the kinds of database a product offers (for example MySQL and SQLite). **Change** opens a pop-up with a tick for each kind. Tenants can only ask for a kind the product offers, so if a request says "CrudApi does not offer SQLite", tick SQLite here first. Ticking a kind gives it to no tenant: each tenant still needs its own approval, with its own limit.
