# Homekeeper Guide

Your own maintenance script for the Acer Swift Neo (Ubuntu 26.04). Version 1.0. Read it once, then come back when you need a command.

## What homekeeper is

One script with four jobs: build your folder layout, report the health of the machine, back up your files to another disk, and clean out clutter. It does not run by itself. You run it when you choose to.

**setup**

Creates the folders, short README notes and a global Git ignore list. Safe to repeat.

**status**

One-screen health report. Changes nothing.

**backup**

Copies your important folders to an external disk with rsync. Dry run unless you add `--run`.

**clean**

Shows what can be cleaned. With `--apply` it asks before each step.

### Safety rules built in

- Nothing is copied or deleted unless you add `--run` (backup) or `--apply` (clean).
- Downloads, documents and code are never deleted by the script. Downloads, the Maven cache and Trash are only reported.
- A backup to the same disk as your home folder is refused, because a disk failure would lose both copies.
- `~/.ssh` is deliberately not backed up. Keep SSH keys in an encrypted place of your own.

### Where things live

| What | Path |
| --- | --- |
| The script | `~/.local/bin/homekeeper` |
| Optional settings file | `~/.config/homekeeper.conf` |
| Last-backup timestamp | `~/.local/state/homekeeper/last-backup` |
| Backup copy on the external disk | `YOURDISK/homekeeper-backup/` |
| Global Git ignore list | `~/.config/git/ignore` |

**Your routine in one line:** weekly, run `homekeeper status`, then a backup dry run, then the real backup. Monthly, run `homekeeper clean`.

## Install or reinstall

The file was delivered to your Downloads folder. These commands put it where your terminal can find it.

```
mkdir -p ~/.local/bin
cp ~/Downloads/homekeeper ~/.local/bin/homekeeper
chmod +x ~/.local/bin/homekeeper
sudo apt install -y rsync
homekeeper help
```

- **mkdir -p** creates the folder (no error if it exists).
- **cp** copies the script there. **chmod +x** marks it as runnable.
- **rsync** is the copy tool the backup uses.

If `homekeeper` says "command not found", open a new terminal. Ubuntu adds `~/.local/bin` to your PATH only for terminals started after that folder exists.

### First run

```
homekeeper setup
homekeeper status
```

### Update the script later

Copy a newer file over the old one with the same `cp` command. Your settings file and backup history are separate, so nothing is lost.

### Check the version

```
homekeeper --version
```

### Remove it

```
rm ~/.local/bin/homekeeper
rm -r ~/.local/state/homekeeper
rm -f ~/.config/homekeeper.conf
```

Your folders and backups are not touched.

## Every command

homekeeper setup safe to repeat

**Purpose:** create the folder layout once, so everything has a place.

```
homekeeper setup
```

**It creates** (only what is missing): Documents, Downloads, Pictures, Music, Videos; `dev/work`, `dev/personal`, `dev/learning`, `dev/tools`; `servers/data`; notes, backups, playground; `~/.local/bin`.

**It also writes** a README in `~/dev` and `~/servers`, and the global Git ignore list (build folders, `node_modules/`, `.env`, keys, logs). Existing files are never overwritten, so your own edits are safe.

**Output:** `created` for new items, `exists` for ones already there.

homekeeper status changes nothing

**Purpose:** a one-screen health check.

```
homekeeper status
```

| Section | What it tells you | Act when |
| --- | --- | --- |
| Disk | Size, used, free and % of the root disk | `[!!]` at 85% or more: run `homekeeper clean` |
| Biggest places | Size of dev, servers, Documents, Pictures, Videos, Downloads, .m2, .gradle, .cache, snap, .sdkman | One folder is far bigger than expected |
| Docker | Images, containers and volumes space (`docker system df`) | Reclaimable space is large: run clean |
| Git repositories | Repos under `~/dev` (4 levels deep) with uncommitted changes or unpushed commits | Any `[warn]`: commit and push. "No remote" means the code exists only on this laptop |
| Updates | Number of upgradable packages, reboot-required flag, running kernel | Updates waiting or reboot pending |
| Backup | Days since the last real backup | `[warn]` after 7 days: back up |

The update count comes from the last `sudo apt update`. If you have not run it recently, run it first so the number is fresh.

### Reading the markers

- `[ok]` fine. `[warn]` needs attention soon. `[!!]` needs attention now. Grey lines are information only.

homekeeper backup copies files

**Purpose:** copy your important folders to an external disk.

### Step 1. Find your disk

Plug it in. It mounts under `/media/YOURNAME/DISKLABEL`.

```
ls /media/$USER/
df -h | grep media
```

### Step 2. Dry run (always first)

```
homekeeper backup --dest /media/$USER/YOURDISK
```

Lists what would be copied. Nothing is written. Lines starting with `>f` are files that would be copied.

### Step 3. Real run

```
homekeeper backup --dest /media/$USER/YOURDISK --run
```

On success it prints `Backup finished` and records the time, which `status` then reports.

### Options

| Option | Meaning |
| --- | --- |
| `--dest PATH` | Where to back up. Not needed if `BACKUP_DEST` is set in your config |
| `--run` | Actually copy. Without it, only a dry run |
| `--mirror` | Also delete from the backup what you deleted from the laptop. Dry-run it first and use it sparingly |
| `--allow-same-disk` | Permit a destination on the laptop's own disk. Not a real backup |

### What is copied

Documents, dev, notes, servers and Pictures (folders that do not exist are skipped). Skipped inside them: `target/`, `node_modules/`, `.gradle/`, `__pycache__/`, `.cache/`, because they are rebuilt from source.

By default it only adds and updates files, so a file you delete from the laptop stays in the backup. That is a safety net against accidental deletes.

Before backing up, push your code with `git push`. Git is your second copy of code. Then the disk is the third.

homekeeper clean asks before deleting

**Purpose:** free disk space safely.

### Step 1. Report

```
homekeeper clean
```

Shows sizes only: apt cache, system logs, Docker reclaimable space, old Maven `target/` folders, Downloads older than 60 days, the `.m2` cache and Trash.

### Step 2. Clean, with questions

```
homekeeper clean --apply
```

| Question | What happens if you answer y |
| --- | --- |
| Clear the apt cache and remove unneeded packages | `sudo apt clean` and `sudo apt autoremove --purge` (asks for your password) |
| Shrink system logs to 300M | `sudo journalctl --vacuum-size=300M` |
| Docker prune | `docker system prune -f` removes stopped containers, unused networks and dangling images. Named volumes with your data are kept |
| Delete old target/ folders | Only folders next to a `pom.xml`, untouched for 30+ days. `mvn package` rebuilds them |

Answer **n** (or just press Enter) to skip any step. The default is no.

**Never touched:** Downloads, Documents, code, `~/.m2`, and Trash. Empty Trash from the Files app.

homekeeper help / --version

```
homekeeper help
homekeeper --version
```

Prints the command list or the version. A mistyped command prints the help and exits.

## When to run what

| How often | Command | Why |
| --- | --- | --- |
| Once | `homekeeper setup` | Create folders and the Git ignore list |
| Weekly | `homekeeper status` | Spot full disks, unpushed code, pending updates |
| Weekly | `homekeeper backup --dest ...` then `--run` | Keep a copy on a second disk |
| Monthly | `homekeeper clean` then `--apply` | Reclaim space safely |
| When disk is 85%+ | `homekeeper clean --apply` | The status report will tell you |
| Before a big change | `homekeeper backup --run` | Before upgrades, BIOS updates, repartitioning |

### Weekly routine, step by step (about 10 minutes)

1. `sudo apt update && sudo apt full-upgrade` and restart if asked.
2. `homekeeper status`. Fix any `[warn]` or `[!!]`.
3. Commit and push any repositories it listed.
4. Plug in the backup disk. Run the dry run, glance at it, then the same command with `--run`.
5. Eject the disk from the Files app before unplugging it.

### Monthly add-on

1. `homekeeper clean` and read the report.
2. `homekeeper clean --apply` and answer the questions.
3. Test one file restore (see the Restore tab).

Want a reminder? Put a repeating event in your phone calendar for Sunday evening: "Laptop weekly routine". Scheduled automation is possible, but a manual backup that needs your disk plugged in works best when you are present.

## Change the settings

You do not need to edit the script. Create `~/.config/homekeeper.conf` and put plain shell lines in it. They override the defaults.

```
nano ~/.config/homekeeper.conf
```

Example contents:

```
BACKUP_DEST="/media/YOURNAME/YOURDISK"
DISK_WARN_PERCENT=80
BACKUP_SOURCES=("$HOME/Documents" "$HOME/dev" "$HOME/notes" "$HOME/servers" "$HOME/Pictures" "$HOME/Music")
```

Save in nano with Ctrl+O, Enter, then exit with Ctrl+X. With `BACKUP_DEST` set you can run just `homekeeper backup` and `homekeeper backup --run`.

### All settings

| Name | Default | Meaning |
| --- | --- | --- |
| `DISK_WARN_PERCENT` | 85 | Root disk fullness that triggers a warning |
| `TARGET_OLD_DAYS` | 30 | Maven target folders older than this count as old |
| `DOWNLOADS_OLD_DAYS` | 60 | Downloads older than this are reported, never deleted |
| `JOURNAL_KEEP` | 300M | Log size kept when cleaning |
| `DEV_SEARCH_DEPTH` | 4 | How deep under `~/dev` to look for Git repos |
| `BACKUP_DEST` | empty | Default backup destination |
| `BACKUP_SOURCES` | Documents, dev, notes, servers, Pictures | Folders to back up |
| `BACKUP_EXCLUDES` | target/, node_modules/, .gradle/, \_\_pycache\_\_/, .cache/ | Never copied |

A typo in the config file can stop the script. If homekeeper behaves oddly after an edit, rename the file (`mv ~/.config/homekeeper.conf ~/.config/homekeeper.conf.off`) and try again.

## Getting files back

The backup is a plain folder copy, so you can open it in the Files app and drag out what you need. No special tool is required.

### Restore one file

```
mkdir -p ~/playground/restore
cp "/media/$USER/YOURDISK/homekeeper-backup/Documents/FILE.pdf" ~/playground/restore/
```

### Restore a whole folder (for example dev)

Preview first, then copy. This never deletes anything on the laptop.

```
rsync -avhn /media/$USER/YOURDISK/homekeeper-backup/dev/ ~/dev/
rsync -avh  /media/$USER/YOURDISK/homekeeper-backup/dev/ ~/dev/
```

The first line (`-n`) is a dry run. After restoring code, rebuild what was excluded: `mvn package`, `npm ci`.

### On a fresh Ubuntu install

1. Install the tools from the Linux Care Routine page, then homekeeper.
2. Run `homekeeper setup` to recreate the folders.
3. Plug in the disk and use the rsync restore above for each folder.
4. Recreate your SSH key and add it to GitHub. It was not in the backup on purpose.

Do a test restore of one file every few months. A backup you have never restored is only a hope.

## When something goes wrong

homekeeper: command not found

Open a new terminal. If it persists, check the file exists and is runnable:

```
ls -l ~/.local/bin/homekeeper
echo $PATH
```

The PATH must include `/home/YOURNAME/.local/bin`. If the file is missing, repeat the Install tab.

Permission denied

```
chmod +x ~/.local/bin/homekeeper
```

"is on the SAME disk as your home folder"

The destination is on the laptop's own SSD. Plug in an external drive and use its `/media/$USER/...` path. Only use `--allow-same-disk` for a temporary copy you understand is not a backup.

"Destination does not exist or is not writable"

- Is the disk plugged in and visible in the Files app? Click it once to mount it.
- Check the exact name: `ls /media/$USER/`. Names with spaces need quotes: `--dest "/media/$USER/My Disk"`.
- NTFS or exFAT disks from Windows work. If it is read-only, Windows may have left it flagged; boot Windows, safely eject it there and retry.

rsync is not installed

```
sudo apt install -y rsync
```

Backup finished with errors

Scroll up and read the lines mentioning "rsync:" or "failed". Common causes: the disk was unplugged mid-copy, a file is unreadable, or the disk is full (`df -h /media/$USER/YOURDISK`). Fix it and run the same command again. rsync resumes and only copies the remainder.

On a FAT32 disk, files over 4 GB cannot be stored. Use an ext4 or exFAT disk instead.

Docker section says "not installed or not running"

Docker is missing, stopped, or your user is not in the docker group yet. After `sudo usermod -aG docker $USER` you must log out and back in.

Status shows "No Git repositories found yet"

It only scans `~/dev`, four folders deep. A project sitting elsewhere, such as Downloads, is not checked. Move it under `~/dev/personal` or `~/dev/work`.

A repository says "no remote/upstream set"

It has commits but no GitHub copy. Create an empty repository on GitHub, then:

```
cd ~/dev/personal/PROJECT
git remote add origin git@github.com:USER/REPO.git
git push -u origin main
```

Check your employer's rules before putting work code on a personal GitHub account.

Disk is full and clean did not free much

Find the large folders:

```
du -h --max-depth=1 ~ | sort -h | tail
du -h --max-depth=1 ~/.cache ~/.m2 ~/.sdkman 2>/dev/null | sort -h | tail
```

Typical culprits are Docker images (`docker image ls`), the Maven cache, old videos and Downloads. Decide by hand what to delete. The script reports these on purpose and never removes them for you.

I broke the script while editing

Copy the original again from Downloads (see Install). If the file is gone, ask Claude to generate it again.

Syntax check without running it: `bash -n ~/.local/bin/homekeeper`. No output means no syntax errors.

No section matches your search.