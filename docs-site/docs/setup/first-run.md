---
title: First run
slug: /setup/first-run
---

# First run

Open `/dbmanagement/setup`. The one-time **setup code** is written to the application log and to `setup-code.txt` in the data folder. It proves that whoever finishes setup also runs the server.

| Step | What you do |
|---|---|
| 1. Data folder and code | Enter the setup code |
| 2. New or restore | Start a new installation. (To go back to a [backup](../operations/backups), finish setup first and restore from **Settings**.) |
| 3. Database hosts | Optionally add your first host (can be done later) |
| 4. Platform database | Choose where DbManagement keeps its own data |
| 5. Review | See exactly what will be created, then press **Create everything** |
| 6. First administrator | Choose a user name and password |

## The platform database

| Choice | What happens |
|---|---|
| **A file on this server** (SQLite) | Nothing to set up. Good to start and for one instance. |
| **Create it for me** | A new MySQL database with its own user and password is created on the host from step 3. It is listed under **Databases** as the built-in product *DbManagement* and cannot be deleted from the console. If the name is taken, a short random suffix is added. |
| **A database on SqLiteDb** | A new database is made on a [SqLiteDb](https://websvcin.github.io/sqlitedb/) service you run. Slower than a local file; see [Platform database](./platform-database). |
| **A MySQL database I run** | You created an empty database; DbManagement only adds its tables. |

Not sure? Choose **A file on this server**. It is the simplest, and right for one running copy of the app. There is no button to change it later, so if you plan to run several copies, choose MySQL now.

## The administrator

The first administrator is stored **in the platform database**, with the password hashed. The bootstrap file in the data folder holds only whether setup is finished, where the platform database is (encrypted), and the master key unless you supply one.
