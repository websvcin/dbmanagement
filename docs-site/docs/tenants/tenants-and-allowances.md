---
title: Tenants and allowances
slug: /tenants/tenants-and-allowances
---

# Tenants and allowances

A **tenant** is one of your customers or teams. Register one under **Admin → Tenants**: a name is enough.

- **Tenant id**: made from the name as you type (lowercase letters and digits, 2 to 20). It becomes part of database names, for example `crudapi_acme_reports`, and **cannot change later**.
- **Contact email**: optional, for your records only. DbManagement sends no email to it. It must look like a real address, such as `name@company.com`.

## The journey

1. **Register** the tenant.
2. **Give an allowance** for a product: how many databases, how much storage, which engines. Use `0` storage for no limit.
3. **Issue a developer key** under that allowance, so the product can ask for databases for this tenant.
4. **Connect sign-in** so the tenant's people can look in (see [LoginLink](../sign-in/loginlink)).

The tenant's page shows how far along this is.

## Changing a limit

On the tenant's page, press **Set quota** and change the number for each kind. A limit cannot go below what is already used. Tenants can also ask for more themselves; see [Quota requests](./quota-requests).

## Where the databases go (Place on)

Tenants choose only the **kind** of database (MySQL, SQLite and so on). **You** choose where it lives. On the tenant page, press **Manage** on the product's row and use **Where new databases go**:

- **Any healthy host** (the default): the host with the fewest databases that can create that kind. Plesk, cPanel and Standalone hosts are treated alike.
- **Only this provider**, for example Plesk only.
- **Only this host**, for example one dedicated server for a big tenant.

A pinned allowance never goes elsewhere: if no matching host exists, creating fails with a clear message (`placement_not_configured`); if the matching hosts are all down, creation is queued until one recovers. Changing the setting affects new databases only; existing ones stay where they are.

## Do tenants sign up by themselves?

Only if you open it. By default a platform admin registers tenants. You can open a public sign-up form, where the customer must connect their own LoginLink organization as part of signing up: see [Tenant self sign-up](./self-sign-up).

## Handing a tenant to its owner (claim link)

A tenant you register (in **Admin > Tenants** or with `POST /tenants`) gets a **claim link**, shown once: on the tenant's page right after you register it, or in the API answer. Send it to the person who will run the tenant. It works **once**, ends after 14 days (1 to 90 on request), and only a hash of it is kept, so it cannot be shown again; make a new one from the tenant page (**Hand it over to the owner**) or with `POST /tenants/{id}/claim`. A new link replaces the old one; `DELETE /tenants/{id}/claim` cancels it.

The owner opens the link and chooses:

- **Continue with LoginLink**, when the tenant already has its own LoginLink organization. That person becomes the tenant's admin.
- **An email and password** (12 or more characters). This works before LoginLink exists, which matters when LoginLink itself runs on databases DbManagement provides. The owner lands in the tenant console at once and signs in later at `console/signin?tenant=<id>` with the same email and password. Five wrong attempts lock that email and address out for ten minutes.

The owner can connect the tenant's LoginLink organization themselves in the tenant console under **Sign-in** (a credential of their organization that may register apps; it is used once and not kept), or you can do it from the tenant's sign-in page in Admin, or with the platform API (`PUT /tenants/{id}/signin`). Once it is connected, the owner signing in there **with the same email** is joined to the same account: no second admin and no approval step. After that, **People > Password sign-in** can switch the password off (it is refused while LoginLink is not connected, so nobody is locked out). Someone with a different email still goes through the tenant's admission rule.

A claim link gives full admin rights, so treat it like a password: send it over a channel you trust. It is only offered while nobody signed in through LoginLink is in the tenant. A link made after the owner set a password lets the owner choose a new one (a reset). Self sign-ups do not get a claim link; the person who signs up through their own LoginLink is already the first admin.

The email is matched as LoginLink reports it for the tenant's own organization; DbManagement does not verify it separately.

## Deleting a database

Deleting has two steps, and two different people:

- **Delete (tenant admin or platform admin).** In the console, **Delete…** on a database row asks you to type its name. The database is **locked**: nothing can connect, and your product will get errors. Nothing is erased, and it still counts against the allowance. **Undo delete** brings it back.
- **Remove permanently (platform admin only).** On the database's admin page, **Remove permanently from** (its host) drops the database on the host that holds it. This **cannot be undone**: everything in it is lost and there is no copy to restore from. For a SQLite database the file and its keys are deleted. An imported database is left on its host; DbManagement only stops managing it. The admin must type the database name to confirm.

A tenant can never remove a database from the host. If the hold period of the product ends first, the database is removed automatically.

## Many tenants and many requests

The admin lists are built for large numbers. **Tenants** and **Products** have a search box and pages of 25, and **Register a tenant** and **Register a product** are pop-ups opened from the top right. **Quota requests** shows what is waiting first, with tabs for Approved, Declined and All, and a search by tenant, product or reason. To change an allowance without waiting for a request, find the tenant and use **Set quota** on its page.

## The tenant page

A tenant's page keeps each thing in its own section, with the actions at the top of the section:

- **Products and quota**: one row per product the tenant has (databases by kind, storage, where new ones go, and whether a key exists), with search and pages of 10. **Manage** opens a pop-up for the product's per-kind limits, storage and placement. **+ Give a product** (top right) opens a pop-up with a drop-down of the products this tenant does not have yet (with a filter box when the list is long), then a tick and a number for each kind the product offers. Several kinds can be ticked; only ticked kinds can be created.
- **Developer keys**: **+ Issue a key** picks the product. Revoke is on each row.
- **Databases**: **+ New database** picks the product and one of its approved kinds that still has room. The list has search and pages.

The buttons are switched off, with a reason on hover, when there is nothing to do: no product left to give, or no room for a new database.

### Deleting from the tenant page

**Delete…** next to a database opens a pop-up that says what will happen to that database, and the database name must be typed. It depends on the product's **Deleted databases kept** setting (Products page):

- **Kept N days** (for example 14): the database is locked at once, nothing is dropped, and it is removed from its host automatically when the N days end. It can be restored before then.
- **Kept 0 days ("Remove at once")**: the database is removed permanently from its host within about a minute, and nothing can be restored. The pop-up says so in red and needs an extra tick.
