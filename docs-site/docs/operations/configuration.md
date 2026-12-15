---
title: Configuration
slug: /operations/configuration
---

# Configuration

Every setting is optional. They live in the `DbManagement` section of `appsettings.json`, or in environment variables such as `DbManagement__DataPath`. A change takes effect when the app restarts.

```json
{
  "DbManagement": {
    "RootPath": "/dbmanagement",
    "DataPath": "/var/lib/myapp/dbmanagement"
  }
}
```

| Setting | Default | Meaning |
|---|---|---|
| `RootPath` | `/dbmanagement` | Where the product lives in the app. Lowercase letters, digits and hyphens, no slash at the end. Empty = the whole app |
| `HomePage` | `true` | Shows a public page at the root address that says what the product is and leads to sign-in. `false` sends visitors straight to sign-in |
| `DataPath` | `App_Data/dbmanagement` | The data folder. Use an absolute path outside the deployed app, or a volume |
| `MasterKey` | made for you | The key that encrypts stored secrets: 32 bytes as base64. Set it to keep it out of the data folder |
| `ConfirmMinutes` | empty | A time limit, in minutes, after which pages with secrets ask who you are again. Empty = being signed in is enough. `0` = ask every time |
| `SetupCode` | one-time | Your own setup code instead of a generated one |
| `JobsEnabled` | `true` | Background work: queued creates, removing deleted databases, measuring, webhooks, backups. Leave on |
| `HostCheckMinutes` | `0` | Check every host on a timer. `0` = never: a host is contacted only when there is work. One that does not answer is marked down and checked again until it does |
| `SizeSampleMinutes` | `30` | How often database sizes are measured. `0` = off; storage limits then use the last measurement |
| `ApiRateLimitPerMinute` | `120` | Calls per key per minute, per running copy of the app. `0` = no limit |
| `LoginLinkAddress` | empty | Your LoginLink address, to fill in its forms for you |
| `LoginLinkAllowHttp` | `false` | Allow a plain-http LoginLink that is not on this machine. Testing only |
| `WebhookAllowPrivate` | `false` | Allow webhooks to private addresses and plain http. Testing only |

Who may see passwords, self sign-up and LoginLink are set in the [admin console](../console/admin-console), not here.

## Make a master key

```bash
openssl rand -base64 32
```

```powershell
$b = New-Object byte[] 32
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b)
[Convert]::ToBase64String($b)
```

Set it **before** first-time setup. If you lose it, or change it later, the stored passwords cannot be read.

## The data folder

| Path | What |
|---|---|
| `bootstrap.db` | Whether setup is finished, where the platform database is, and the master key unless you set one |
| `platform.db` | DbManagement's own data, when it is a local file |
| `keys/` | Keys for the sign-in cookies |
| `setup-code.txt` | The setup code, deleted when setup finishes. A recovery code appears here if the database is lost |
| `backups/` | The newest 14 [backups](backups) |
| `restore-previous/` | The files a restore replaced |

Anyone who can read this folder can read the stored secrets, unless the master key is kept elsewhere. Give only the app's account access to it.
