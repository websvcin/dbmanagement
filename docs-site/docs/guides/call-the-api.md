---
title: Call the API from C# or curl
slug: /guides/call-the-api
---

# Call the API from C# or curl

A product asks for databases over plain HTTP with its **developer key** (`dbk_live_…`). There is no client package to install.

## Before you start

1. A platform admin gives the tenant your product, and issues a key (or the tenant makes one under **API keys**).
2. Keep the key in your secret store, never in source control.
3. The base address is `https://your-app/dbmanagement/api/v1`.

## curl

```bash
BASE=https://your-app/dbmanagement/api/v1
AUTH="Authorization: Bearer dbk_live_xxxxxxxx.yyyyyyyy"

curl $BASE/allocation -H "$AUTH"                         # what may I create?

curl -X POST $BASE/databases -H "$AUTH" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: shop-acme-orders" \
  -d '{ "engine": "MySQL", "purpose": "orders" }'        # create one

curl $BASE/databases -H "$AUTH"                          # list them
curl $BASE/databases/db_xxxx/connection -H "$AUTH"       # read the connection again
curl -X DELETE $BASE/databases/db_xxxx -H "$AUTH"        # lock it, and remove it later
```

## C\#

A small client you can paste into your project. It needs nothing beyond .NET 8.

```csharp
using System.Net.Http.Json;

public sealed record Connection(string Host, int Port, string Database, string User, string Password, string ConnectionString);
public sealed record Created(string Id, string Name, string Engine, string State, Connection? Connection, string? Operation);
public sealed record Database(string Id, string Name, string Engine, string State, double SizeMb, string? PurgesOn, string? Error);
public sealed record Problem(string Type, string Title, int Status, string? Detail);

public sealed class DbManagementException(Problem problem) : Exception($"{problem.Title}. {problem.Detail}")
{
    /// <summary>For example "quota_exceeded". It never changes, so it is safe to branch on.</summary>
    public string Type => problem.Type;
}

public sealed class DbManagementApi(HttpClient http)
{
    public async Task<Created> CreateAsync(string engine, string purpose, string idempotencyKey, CancellationToken ct = default)
    {
        using var request = new HttpRequestMessage(HttpMethod.Post, "databases") { Content = JsonContent.Create(new { engine, purpose }) };
        request.Headers.Add("Idempotency-Key", idempotencyKey);
        using var response = await http.SendAsync(request, ct);
        return await ReadAsync<Created>(response, ct);
    }

    public async Task<Database> GetAsync(string id, CancellationToken ct = default)
    {
        using var response = await http.GetAsync($"databases/{id}", ct);
        return await ReadAsync<Database>(response, ct);
    }

    public async Task<Connection> ConnectionAsync(string id, CancellationToken ct = default)
    {
        using var response = await http.GetAsync($"databases/{id}/connection", ct);
        return await ReadAsync<Connection>(response, ct);
    }

    private static async Task<T> ReadAsync<T>(HttpResponseMessage response, CancellationToken ct)
    {
        if (!response.IsSuccessStatusCode)
            throw new DbManagementException((await response.Content.ReadFromJsonAsync<Problem>(ct))!);
        return (await response.Content.ReadFromJsonAsync<T>(ct))!;
    }
}
```

Use it:

```csharp
var http = new HttpClient { BaseAddress = new Uri("https://your-app/dbmanagement/api/v1/") };   // keep the slash at the end
http.DefaultRequestHeaders.Authorization = new("Bearer", developerKey);
var api = new DbManagementApi(http);

var created = await api.CreateAsync("MySQL", "orders", "shop-acme-orders");

// 201: the connection is in the answer, once. 202: queued until a host answers, so wait for it.
var connection = created.Connection;
while (connection is null)
{
    await Task.Delay(TimeSpan.FromSeconds(15));
    var now = await api.GetAsync(created.Id);
    if (now.State == "Failed") throw new Exception(now.Error);
    if (now.State == "Active") connection = await api.ConnectionAsync(created.Id);
}

await using var db = new MySqlConnector.MySqlConnection(connection.ConnectionString);
```

For a SQLite database, `Host` is its web address and `Password` is its key:

```csharp
var db = new SqLiteDbDatabase(new HttpClient(), connection.Host, connection.Password);   // WebSvc.SqLiteDb.Client
```

## Do it right

- **Always send an `Idempotency-Key`** you can make again, such as `product-tenant-purpose`. If the network drops after the database was made, sending the same call again returns the same answer instead of `name_taken`. Keys are remembered for 24 hours.
- **Handle `202`.** It is not an error: no host was reachable, so the request is queued. Poll as above, or take the `dbm.database.ready` [webhook](../api-reference/webhooks).
- **Save the connection** in your secret store. Reading it again works, but every read is recorded in the audit log.
- **Branch on `type`, not on the text.** See [Errors](../api-reference/errors).

```csharp
catch (DbManagementException e) when (e.Type == "quota_exceeded") { /* ask for more: POST quota-requests */ }
```

## Generate a client

The OpenAPI files work with the usual generators: `/dbmanagement/openapi/v1.json` for this API and `/dbmanagement/openapi/admin-v1.json` for the [Platform API](../api-reference/platform-api).
