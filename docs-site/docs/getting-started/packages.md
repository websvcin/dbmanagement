---
title: The packages
slug: /getting-started/packages
---

# The packages

You install **one** package. NuGet brings the rest.

```bash
dotnet add package WebSvc.DbManagement --prerelease
```

## What comes with it

| Package | Why it is there |
|---|---|
| [`WebSvc.DbProvisioner`](https://www.nuget.org/packages/WebSvc.DbProvisioner) | Creates databases on MySQL and PostgreSQL servers, Plesk and cPanel |
| [`WebSvc.SqLiteDb.Client`](https://www.nuget.org/packages/WebSvc.SqLiteDb.Client), [`WebSvc.SqLiteDb.Data`](https://www.nuget.org/packages/WebSvc.SqLiteDb.Data) | Talks to a SqLiteDb service |
| `MySqlConnector`, `Npgsql`, `Microsoft.Data.SqlClient` | The database drivers |
| `Microsoft.Data.Sqlite`, `Dapper` | DbManagement's own data |
| `Microsoft.IdentityModel.*` | Checks LoginLink sign-ins |

All are on nuget.org, so a build needs no private feed.

## Do I need another package?

| I am writing… | I need |
|---|---|
| The app that **runs** DbManagement | `WebSvc.DbManagement` |
| A product that **asks** for databases | Nothing. It is plain HTTP and JSON: see [Call the API](../guides/call-the-api) |
| A product that **uses** a MySQL, PostgreSQL or SQL Server database it was given | Your usual driver |
| A product that **uses** a SQLite database it was given | [`WebSvc.SqLiteDb.Client`](https://websvcin.github.io/sqlitedb/guides/dotnet-client), or [`WebSvc.SqLiteDb.Data`](https://websvcin.github.io/sqlitedb/guides/ado-net-dapper) for Dapper and ADO.NET |
| A service that **holds** SQLite databases for DbManagement to create | [`WebSvc.SqLiteDb`](https://websvcin.github.io/sqlitedb/getting-started/add-to-your-app). It can be the same app or another one |

## The family

Each product works alone. Together they cover a platform:

| Product | What it does |
|---|---|
| **DbManagement** | Databases for products and tenants |
| [SqLiteDb](https://websvcin.github.io/sqlitedb/) | SQLite databases as a service |
| [LoginLink](https://websvcin.github.io/loginlink/) | Sign-in for people |
| [CrudApi](https://websvcin.github.io/crudapi/) | A REST API over a database |
| [PayLink](https://websvcin.github.io/paylink/) | Payments |
