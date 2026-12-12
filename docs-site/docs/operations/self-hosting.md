---
title: Self-hosting
slug: /operations/self-hosting
---

# Self-hosting

- **Requirements**: .NET 8 and a writable data folder.
- **Several instances**: put the platform database on MySQL (not SQLite), use the same `MasterKey`, and give every copy the same `bootstrap.db` and `keys` folder from the first one's data folder. This has not been tested yet; one copy is the safe choice for now. Rate limits and background work are per instance.
- **Updates**: schema scripts run forward only, at start. Back up first.
- **Docker addresses**: if the databases are on the Docker host, the address your products use is often `host.docker.internal` or `172.17.0.1`: set it as the host's **connect address**.
- **Several products in one app**: set each product's root path in configuration so they never clash.

## Behind a proxy

Sign-in addresses, claim links and cookies use the address the request arrived at. Behind nginx, IIS, a load balancer or Cloudflare, tell ASP.NET Core to use the public one, **before** the other `app.` lines in `Program.cs`:

```csharp
using Microsoft.AspNetCore.HttpOverrides;

var forwarded = new ForwardedHeadersOptions
{
    ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto | ForwardedHeaders.XForwardedHost
};
forwarded.KnownProxies.Add(System.Net.IPAddress.Parse("10.0.0.1"));   // the address of your proxy
app.UseForwardedHeaders(forwarded);
```

List only proxies you run: anyone else could pretend to come from another address.

## Docker

There is no ready-made image. Build one from your own app:

```dockerfile
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY . .
RUN dotnet publish -c Release -o /out

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /out .
ENV DbManagement__DataPath=/data/dbmanagement
VOLUME /data
ENTRYPOINT ["dotnet", "MyPlatform.dll"]
```

```bash
docker build -t my-platform .
docker run -d -p 8080:8080 -v my-platform-data:/data --name my-platform my-platform
docker logs my-platform        # the setup code
```

## Before you go live

- [ ] `DataPath` is outside the deployed app, on storage that survives a restart, and is backed up.
- [ ] `MasterKey` comes from a secret store.
- [ ] The site is served over https, and forwarded headers are set up behind a proxy.
- [ ] Each database server has a dedicated account for DbManagement.
- [ ] The databases themselves are backed up on their servers. DbManagement does **not** do that.
- [ ] You restored a [backup](./backups) once, to know it works.
