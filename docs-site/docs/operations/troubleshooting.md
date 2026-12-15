---
title: Troubleshooting
slug: /operations/troubleshooting
---

# Troubleshooting

## Installing

**`dotnet add package` cannot find a stable version.** DbManagement is a pre-release. Add `--prerelease`.

**The app stops at start with "DbManagement:RootPath … is not valid".** Use lowercase letters, digits and hyphens, begin with a slash and do not end with one. `/health`, `/ready`, `/swagger` and `/error` are reserved.

## Setup

**I cannot find the setup code.** It is in the app's log and in `setup-code.txt` in the [data folder](./configuration#the-data-folder). Or choose your own: set `DbManagement__SetupCode` and restart.

**"Too many wrong codes."** After 8 wrong tries, wait ten minutes.

**Setup starts again after every deployment.** The data folder was replaced. Set `DataPath` to a folder outside the deployed app, or mount a volume.

**"Create it for me" is greyed out.** It needs a MySQL host from the step before. Choose **A file on this server** instead; it is fine for one running copy.

## Hosts

**The host test fails.** The list shows which step failed.

| What failed | Usual cause |
|---|---|
| Could not reach the server | A wrong address or port, a firewall, or a database that listens only on its own machine |
| The login was refused | A wrong user, password or token; MySQL accounts are also tied to an address (`'dbm'@'%'`) |
| Could not create the probe | The account lacks rights. See [Database server](../setup/hosts-and-providers#database-server-standalone) |
| TLS certificate | The panel has a self-signed certificate. Under **Advanced** you can switch the check off for a server you trust |

**In Docker, "localhost" does not work.** Inside a container it means the container. Use `host.docker.internal`, or the other container's name.

**My product cannot connect, but DbManagement can.** They may see the server at different addresses. Edit the host and set **Address databases are reached at**.

## Creating databases

| The API says | Why, and what to do |
|---|---|
| `engine_disabled` | That kind is blocked. Allow it under **Engines & providers** |
| `engine_not_configured` | No host creates that kind. Add one |
| `forbidden_engine` | This tenant was not given that kind. Use **Set quota** on its page |
| `quota_exceeded` | A limit is reached. A deleted database counts until its hold ends |
| `placement_not_configured` | The allowance is tied to a host or provider that does not exist. Change **Where new databases go** under **Manage** |
| `name_taken` | That purpose was used before. Choose another |
| `202` and it stays `Provisioning` | The host does not answer. Fix it, then press **Test now** on the Hosts page |

Every answer is explained in [Errors](../api-reference/errors).

## Signing in

**I forgot the owner's password.** Choose **Forgot your password or user name?** on the sign-in page. It writes a one-time code to a file on the server. See [The local owner](../sign-in/local-owner.md).

**Sign-in is refused even with the right password.** Five wrong passwords lock that name at your address for ten minutes.

**LoginLink signs me in, but DbManagement says I am waiting.** An admin must approve you under **People**. The local owner always can.

**Someone I removed cannot get back in.** That is intended, whatever the admission rule: approve them again under **People**.

**LoginLink sends me back to a wrong address, or to `http`.** The app is behind a proxy and does not know its public address. See [Behind a proxy](./self-hosting#behind-a-proxy).

## "DbManagement is temporarily unavailable"

It cannot reach its own database. The rest of your app keeps running, and DbManagement recovers by itself once the database answers.

If the database **moved**, open **I run this server** on that page, enter the recovery code from the log, and give the new address. It must already hold DbManagement's data; an empty database is refused.

Monitoring can read `/dbmanagement/health`. Its `status` is `needs-setup`, `starting`, `ready` or `degraded`.

## Webhooks

**My address is refused.** It must be `https` and public. For a test on your own machine set `WebhookAllowPrivate` to `true`.

**The signature does not match.** Compute it over the **raw** body, before any JSON parsing. See [Verify the signature](../api-reference/webhooks#verify-the-signature).

## Still stuck?

Open an issue at [github.com/websvcin/dbmanagement](https://github.com/websvcin/dbmanagement/issues) with the version, what you did and what you saw. Remove passwords, keys and host names first.
