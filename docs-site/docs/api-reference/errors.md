---
title: Errors
slug: /api-reference/errors
---

# Errors

Errors are `application/problem+json` with `type`, `title`, `status` and `detail`. Match on `type`; it will not change.

| type | Status | Meaning | What to do |
|---|---|---|---|
| `invalid_key` | 401 | The key is missing, wrong, expired or revoked | Send `Authorization: Bearer dbk_live_…`; ask for a new key |
| `missing_scope` | 403 | The key lacks the scope (`connection:read`) | Ask for a key with the scope |
| `forbidden_engine` | 403 | The allowance does not allow that engine | Use an allowed engine |
| `engine_disabled` | 403 | The platform has blocked that engine | Use another engine |
| `tenant_suspended` | 403 | The tenant is suspended, so its keys do not work. Nothing was deleted | Ask an admin to reactivate it |
| `invalid_request` | 422 | Something in the request is not valid | Fix the field named in `detail` |
| `not_found` | 404 | No such resource for your allowance | Check the id |
| `name_taken` | 409 | A database with that name exists | Use another purpose |
| `quota_exceeded` | 409 | Database or storage limit reached | Delete something or ask for more |
| `not_active` | 409 | The database is not `Active` | Wait, or restore it |
| `not_pending_delete` | 409 | Only a database in pending delete can be restored | — |
| `not_ready` | 409 | Still being created, or failed | Poll until `Active` |
| `no_password` | 409 | The password is not held (imported database) | Rotate once |
| `no_account` | 409 | The database's user is not known | Ask an admin to import it again with its user |
| `rotate_unsupported` | 409 | Rotation is not available on Plesk and cPanel | Change it in the panel |
| `confirmation_required` | 409 | Deleting needs a confirmation: the product removes deleted databases at once, so it cannot be undone | Repeat with `?understand=true` (tenant API) or `"understand": true` (platform API) if you are sure. Nothing was deleted |
| `request_pending` | 409 | A quota request is already waiting | Wait for a decision |
| `allocation_exists` | 409 | The tenant already has that product | Ask for more databases instead |
| `already_decided` | 409 | The request was already approved, declined or withdrawn | Nothing to do |
| `too_many_webhooks` | 409 | At most 5 webhooks per allowance | Delete one |
| `platform_database` | 409 | DbManagement's own database cannot be deleted or rotated | — |
| `engine_not_configured` | 409 | No host for that engine yet | Ask an admin to add one |
| `placement_not_configured` | 409 | The allowance is tied to a host or provider that does not exist | Ask an admin to change where it goes |
| `rate_limited` | 429 | Too many calls | Wait for `Retry-After` |
| `no_healthy_host` | 503 | No healthy host can create it | Creates queue (`202`); retry others later |
| `provision_failed` | 503 | The host failed to create it | Try again later |
| `rotate_failed` | 503 | The host could not change the password | Try again later |
| `engine_not_built` | 503 | Engine not available in this version | Use another |
| `needs_setup` | 503 | Not set up yet | An admin must finish setup |
| `starting` | 503 | Starting, and connecting to its own database | Retry after `Retry-After` |
| `host_unreachable` | 503 | The host did not answer. The request is queued | Nothing; it finishes on its own |
| `degraded` | 503 | Cannot reach its own database | Retry later |

For example:

```json
{ "type": "forbidden_engine", "title": "MySQL is not allowed for this allocation", "status": 403, "detail": "Allowed: SQLite." }
```

The [Platform API](./platform-api) answers in the same shape and has a few more types, such as `product_in_use` and `tenant_has_people`.
