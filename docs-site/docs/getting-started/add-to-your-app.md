---
title: Add it to your app
slug: /getting-started/add-to-your-app
---

# Add it to your app

DbManagement is a NuGet package, [WebSvc.DbManagement](https://www.nuget.org/packages/WebSvc.DbManagement). You add it to an ASP.NET Core app with **one command and two lines of code**.

## What you need

- An **ASP.NET Core app on .NET 8** (any template: `web`, `webapi`, `mvc`, `razor`). A new empty one works.
- A **folder the app can write to**. By default it uses `App_Data/dbmanagement` inside the app.
- Somewhere to create databases: a MySQL, PostgreSQL or SQL Server server, a Plesk or cPanel account, or a [SqLiteDb](https://websvcin.github.io/sqlitedb/) service. You can add this after setup.

## 1. Add the package

```bash
dotnet add package WebSvc.DbManagement --prerelease
```

:::info Why `--prerelease`
DbManagement is a pre-release (`0.1.0-alpha.2`). Without `--prerelease`, `dotnet add package` looks only for stable versions and says it cannot find one.
:::

Or in your `.csproj`:

```xml
<PackageReference Include="WebSvc.DbManagement" Version="0.1.0-alpha.2" />
```

Everything it depends on comes with it. See [The packages](packages).

## 2. Add two lines to `Program.cs`

```csharp
using WebSvc.DbManagement;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbManagement(builder.Configuration);   // 1. register it

var app = builder.Build();
app.MapDbManagement();                                     // 2. map its pages and APIs

app.Run();
```

Keep your own services and routes as they are, and put the two lines next to them.

## 3. Run it and finish setup

```bash
dotnet run
```

The log shows a one-time setup code:

```text
warn: WebSvc.DbManagement.Setup.SetupCodeService[0]
      DbManagement setup code: XKUQ-J4CG. Open the setup page and enter it. (also in …/App_Data/dbmanagement/setup-code.txt)
```

Open `http://localhost:<your port>/dbmanagement/setup` and enter it. [First run](../setup/first-run) explains every step.

## Where things are

With the default settings, your app now answers at:

| Address | What | Who uses it |
|---|---|---|
| `/dbmanagement/setup` | First run | You, once |
| `/dbmanagement/signin` | Sign-in | Everyone |
| `/dbmanagement/admin` | [Admin console](../console/admin-console) | Platform admins and auditors |
| `/dbmanagement/console` | [Tenant console](../console/tenant-console), entered at `/console/signin?tenant=<id>` | A tenant's people |
| `/dbmanagement/signup` | [Self sign-up](../tenants/self-sign-up), if you open it | New customers |
| `/dbmanagement/api/v1` | [Tenant API](../api-reference/overview) | Products, with a developer key |
| `/dbmanagement/api/admin/v1` | [Platform API](../api-reference/platform-api) | Scripts, with a platform key |
| `/dbmanagement/docs` | Documentation inside the product; needs no internet | Developers |
| `/dbmanagement/swagger`, `/swagger/admin` | Swagger UI for each API | Developers |
| `/dbmanagement/openapi/v1.json`, `/openapi/admin-v1.json` | OpenAPI files | Code generators |
| `/dbmanagement/health` | Health, as JSON | Monitoring |

## Change the address

```json
{ "DbManagement": { "RootPath": "/databases" } }
```

Lowercase letters, digits and hyphens, one or more segments, no slash at the end. An empty value makes DbManagement own the whole app, which makes sense only when it is the only thing in it. `/health`, `/ready`, `/swagger` and `/error` at the app's own root stay yours.

All settings are in [Configuration](../operations/configuration).

## Good to know

- **It shares nothing with the rest of your app**: its own data folder, sign-in cookies and database. Several products can live in one app, each with its own root path.
- **It starts even when its database is down.** Your app keeps running; DbManagement's own pages say it is unavailable, and it recovers by itself.
- **A persistent data folder is essential.** It holds the key to every stored password. In production set `DataPath` to an absolute folder outside the deployed app; in Docker, mount a volume.

## Next steps

- [Quickstart](quickstart): the whole path, with commands to paste.
- [Hosts and providers](../setup/hosts-and-providers): connect your servers.
- [Security](../operations/security) and [Self-hosting](../operations/self-hosting): before going live.
