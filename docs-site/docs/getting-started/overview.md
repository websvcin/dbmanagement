---
title: Overview
slug: /
---

# DbManagement

DbManagement creates, hands out and looks after databases for your products and your customers (tenants). A product asks for a database through a small REST API; DbManagement creates it on a server you control, with its own user and password, and keeps count of who has what.

It is a NuGet package, [WebSvc.DbManagement](https://www.nuget.org/packages/WebSvc.DbManagement), that runs inside your own **ASP.NET Core** app. One command and two lines of code add it, and it brings its own setup wizard, sign-in, console, API and documentation.

```bash
dotnet add package WebSvc.DbManagement --prerelease
```

```csharp
builder.Services.AddDbManagement(builder.Configuration);
app.MapDbManagement();
```

| I want to… | Go to |
|---|---|
| See it work in ten minutes, with no database server | [Quickstart](getting-started/quickstart) |
| Add it to my app | [Add it to your app](getting-started/add-to-your-app) |
| Connect my MySQL, PostgreSQL, SQL Server, Plesk or cPanel | [Hosts and providers](setup/hosts-and-providers) |
| Ask for databases from my code | [Call the API from C# or curl](guides/call-the-api) |
| Script everything an admin does | [Platform API](api-reference/platform-api) |

## What you get

- **Databases** on servers you run: **MySQL**, **PostgreSQL** and **SQL Server** through an admin login, **Plesk** or **cPanel**, and **SQLite** through a [SqLiteDb](https://websvcin.github.io/sqlitedb/) service.
- **Products, tenants and allowances**: how many databases of each kind, and how much storage, each product and tenant may use.
- **Two REST APIs**: one a product uses for its own databases, one for scripts that run the platform. Both come with Swagger and an OpenAPI file.
- **An admin console** for you, and a console for each tenant's own people.
- **Sign-in through [LoginLink](https://websvcin.github.io/loginlink/)**, optional, with a local owner that always works.
- **Safe deletes**: a deleted database is locked and kept for days before it is removed.
- **An audit log** in which an edit shows, signed webhooks, quota requests, and daily backups of its own data.

:::caution Status: pre-release
Version `0.1.0-alpha.2`. SQLite databases are tested against a real SqLiteDb service. MySQL, PostgreSQL, SQL Server, Plesk, cPanel and LoginLink are covered by automated tests that use **simulated** servers. Try it on a test server first, and tell us what you find.
:::

## Who it is for

You run a platform with several products, or one product with many customers, and you are tired of creating databases by hand or giving every product the keys to your servers. DbManagement is the one place that holds those keys.

It does **not** sit between your product and its data. Once a database exists, the product connects to it directly.
