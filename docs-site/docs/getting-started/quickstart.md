---
title: Quickstart
slug: /getting-started/quickstart
---

# Quickstart

From nothing to a working database, requested by an API call, in about ten minutes. You need the **.NET 8 SDK** and nothing else: this uses a [SqLiteDb](https://websvcin.github.io/sqlitedb/) service in the same app, so there is no database server to install. The steps are the same for MySQL, PostgreSQL or SQL Server; only step 3 differs.

## 1. Make the app

```bash
dotnet new web -n MyPlatform
cd MyPlatform
dotnet add package WebSvc.DbManagement --prerelease
dotnet add package WebSvc.SqLiteDb --prerelease
```

Replace `Program.cs` with:

```csharp
using WebSvc.DbManagement;
using WebSvc.SqLiteDb;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSqLiteDb(builder.Configuration);
builder.Services.AddDbManagement(builder.Configuration);

var app = builder.Build();
app.MapSqLiteDb();
app.MapDbManagement();
app.Run();
```

Run it on a fixed port:

```bash
dotnet run --urls http://localhost:5050
```

The log shows two one-time codes, one for each product. You need both.

```text
warn: WebSvc.DbManagement.Setup.SetupCodeService[0]
      DbManagement setup code: XKUQ-J4CG. Open the setup page and enter it. (also in …/App_Data/dbmanagement/setup-code.txt)
```

## 2. Set up SqLiteDb

Open `http://localhost:5050/sqlitedb/portal`, enter **its** setup code, choose a user name and password, and copy the **admin token** (`sla_…`) it shows once.

## 3. Set up DbManagement

Open `http://localhost:5050/dbmanagement/setup`.

| Step | Do this |
|---|---|
| Data folder & code | Enter DbManagement's setup code |
| New or restore | **Continue with a new installation** |
| Database hosts | Choose **SqLiteDb**. Server address `http://localhost:5050/sqlitedb`, name `sqlite-1`, and paste the admin token. Press **Test & verify**, then **Save and continue** |
| Platform database | Choose **A file on this server**, then **Continue** |
| Review | Leave **Also allow SQLite** ticked and press **Create everything** |
| First administrator | Choose a user name and a password of 12 or more characters |

You are now in the admin console.

## 4. Register a product and a tenant

1. **Products → + Register a product**. Name `Shop`, **Many customers**, untick MySQL and tick **SQLite**, and register it.
2. **Tenants → + Register a tenant**. Name `Acme Corp`, id `acme`. (The *claim link* shown next is for handing the tenant to its owner; ignore it for now.)
3. On the tenant's page press **+ Give a product**: choose `Shop`, **Access with a quota**, tick **SQLite** and set `3`.
4. Press **+ Issue a key** and copy the **developer key** (`dbk_live_…`). It is shown once.

## 5. Ask for a database

This is what your product does:

```bash
curl -X POST http://localhost:5050/dbmanagement/api/v1/databases \
  -H "Authorization: Bearer dbk_live_xxxxxxxx.yyyyyyyy" \
  -H "Content-Type: application/json" \
  -d '{ "engine": "SQLite", "purpose": "orders" }'
```

```json
{
  "id": "db_t28uc57j36bc",
  "name": "shop_acme_orders",
  "engine": "SQLite",
  "state": "Active",
  "createdAt": "2026-12-12T16:36:16.922Z",
  "connection": {
    "host": "http://localhost:5050/sqlitedb/v1/db/shop_acme_orders",
    "port": 0,
    "database": "shop_acme_orders",
    "user": "shop_acme_orders/key_c5bbc84a",
    "password": "slk_…",
    "connectionString": "Url=http://localhost:5050/sqlitedb/v1/db/shop_acme_orders;Token=slk_…;"
  }
}
```

The database exists. For SQLite, `host` is its web address and `password` is its access key. For MySQL, PostgreSQL and SQL Server they are the server name and a real password, and `connectionString` is ready for ADO.NET.

:::tip On Windows
PowerShell treats quotes differently. Use `curl.exe`, or try the call in the browser at `http://localhost:5050/dbmanagement/swagger`.
:::

## 6. Use it

```bash
curl -X POST http://localhost:5050/sqlitedb/v1/db/shop_acme_orders/query \
  -H "Authorization: Bearer slk_…" \
  -H "Content-Type: application/json" \
  -d '{ "sql": "select 1+1 as two" }'
```

```json
{ "columns": ["two"], "rows": [[2]], "truncated": false, "rowsAffected": 0, "lastInsertRowId": null, "durationMs": 5 }
```

In the admin console, **Databases** lists the new database and **Audit log** shows who asked for it.

## Next

- Add a real database server: [Hosts and providers](../setup/hosts-and-providers).
- Call the API from your code: [C# and curl](../guides/call-the-api).
- Find your way around: [Admin console](../console/admin-console).
- Before going live: [Security](../operations/security) and [Self-hosting](../operations/self-hosting).
