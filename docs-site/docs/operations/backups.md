---
title: Backups
slug: /operations/backups
---

# Backups

DbManagement copies its own data daily into `backups/` under the data folder, and keeps the newest 14.

| Platform database | What is copied |
|---|---|
| SQLite | The bootstrap file and `platform.db` (a consistent copy, even while running) |
| MySQL or SqLiteDb | The bootstrap file and `platform.json`, a JSON export of every table (secrets stay encrypted) |

You can also press **Back up now** under **Admin → Settings**.

## Restore

Under **Admin → Settings → Restore a backup**: choose a backup, type `RESTORE`, and confirm with your password. Nothing changes yet. **Restart the app** and the files are swapped as it starts, before anything opens them. The files that were live are kept in `restore-previous`, so you can undo it. Going back removes everything done since the backup. Only the SQLite files are restored this way. (By hand: stop the app, copy the files from a backup folder over the live ones, start it.) For a MySQL or SqLiteDb platform database there is **no restore button yet**: back that server up in its own way too, and restore it there.

:::caution
Backups hold the same secrets as the data folder, including the master key unless you set it elsewhere. Protect them the same way. Backups do **not** include your customers' databases; back those up on the servers themselves.
:::
