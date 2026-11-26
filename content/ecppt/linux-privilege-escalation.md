## Linux Privilege Escalation Methodology Checklist

> Status: **Planned Practice Room** — This Markdown template serves as my structured auditing workflow for Module 05 and will be populated with real lab findings once completed.

### 1. Local Enumeration Baseline

Inspect user context, OS release, mounted drives, and active scheduled jobs without making noisy assumptions:

```bash
id
uname -a
cat /etc/os-release
sudo -l
```

### 2. SUID / SGID & POSIX Capabilities Inspection

Identify binaries carrying elevated bits (`4000` / `2000`) or file capabilities (`cap_setuid`):

```bash
find / -perm -4000 -type f 2>/dev/null
getcap -r / 2>/dev/null
```

### 3. Cron Jobs & Writable Script Paths

Verify scheduled automation executed under `root` and confirm file/directory ACLs:

```bash
cat /etc/crontab
ls -la /etc/cron.d/
echo $PATH
```

---

### Remediation Verification Checklist

- Strip unnecessary SUID permissions from general-purpose utilities (`chmod u-s <binary>`).
- Enforce `root:root` ownership and `0700` permissions on cron scripts and invoke executables via absolute paths.
- Audit `/etc/sudoers` entries to eliminate wildcard parameters and unrestricted `NOPASSWD` wrappers.
