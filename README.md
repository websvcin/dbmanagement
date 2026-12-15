# DbManagement

> **Databases for your products and tenants, created on request.**
>
> A product asks through a small REST API. DbManagement checks its allowance, creates the database on a server you control, with its own user, and returns the connection once.

📖 **[Documentation](https://websvcin.github.io/dbmanagement/)** · 📦 **[NuGet](https://www.nuget.org/packages/WebSvc.DbManagement)** · 🧩 Family: [SqLiteDb](https://websvcin.github.io/sqlitedb/) · [SuiteApp](https://websvcin.github.io/suite-apps/) · [LoginLink](https://websvcin.github.io/loginlink/) · [CrudApi](https://websvcin.github.io/crudapi/) · [PayLink](https://websvcin.github.io/paylink/)

> **Pre-release (0.1.0-alpha.2).** SQLite databases are tested against a real SqLiteDb service. MySQL, PostgreSQL, SQL Server, Plesk, cPanel and LoginLink are covered by automated tests that use simulated servers. Try it on a test server first.

This repository holds the **documentation**. The package is on NuGet.

## Add it to an ASP.NET Core app

```bash
dotnet add package WebSvc.DbManagement --prerelease
```

```csharp
using WebSvc.DbManagement;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbManagement(builder.Configuration);   // 1

var app = builder.Build();
app.MapDbManagement();                                     // 2
app.Run();
```

Run the app, open `/dbmanagement/setup`, and enter the setup code from the log. **[Add it to your app](https://websvcin.github.io/dbmanagement/getting-started/add-to-your-app)** has every step, and the **[Quickstart](https://websvcin.github.io/dbmanagement/getting-started/quickstart)** takes you to a working database in about ten minutes, with no database server to install.

## What you get

- **Databases** on MySQL, PostgreSQL and SQL Server through an admin login, Plesk or cPanel, and SQLite through [SqLiteDb](https://websvcin.github.io/sqlitedb/).
- **Products, tenants and allowances**: how many databases of each kind, and how much storage, each may use.
- **Two REST APIs**: one for products, one for scripts that run the platform. Swagger and OpenAPI files included.
- **Two consoles**: one for platform admins, one for each tenant's people, with optional self sign-up.
- **Safe deletes**: a deleted database is locked and kept for days before it is removed.
- **Sign-in through LoginLink** (optional), with a local owner that always works.
- **An audit log**, signed webhooks, quota requests and daily backups of its own data.

## Ask for a database

```bash
curl -X POST https://your-app/dbmanagement/api/v1/databases \
  -H "Authorization: Bearer dbk_live_…" \
  -H "Content-Type: application/json" \
  -d '{ "engine": "MySQL", "purpose": "reports" }'
```

From C#: see [Call the API](https://websvcin.github.io/dbmanagement/guides/call-the-api).

## Licence

MIT.
