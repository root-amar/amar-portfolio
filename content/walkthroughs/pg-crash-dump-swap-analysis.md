

<br>

<div align="center">
  <h1>💾 Level 30: Crash Dump & Swap Analysis Walkthrough 💾</h1>
  <p><b>Platform:</b> Pentest Garage | <b>Category:</b> Linux Intermediate | <b>Difficulty:</b> Medium | <b>Points:</b> 150</p>
  <p><i>Date Completed: 23 October 2026</i></p>

[![Platform - Pentest Garage](https://img.shields.io/badge/Platform-Pentest%20Garage-blue?style=flat-square&logo=hackthebox)](https://pentestgarage.com)
[![Category - Linux Intermediate](https://img.shields.io/badge/Category-Linux%20Intermediate-orange?style=flat-square&logo=linux)](../../README.md)
[![Difficulty - Medium](https://img.shields.io/badge/Difficulty-Medium%20(150%20pts)-yellow?style=flat-square)](./README.md)
[![MITRE ATT&CK](https://img.shields.io/badge/MITRE%20ATT%26CK-T1083%20%7C%20T1005%20%7C%20T1552-red?style=flat-square)](https://attack.mitre.org/)
</div>

---

## 🎯 Target & Mission Objective
> **Investigate an unexpected session termination where a system administrator was editing a confidential disaster recovery document in `/var/backups`. Perform Linux filesystem forensics to discover hidden residual editor swap structures, extract unsaved in-memory buffer artifacts, and decode the embedded Base64 authentication bearer token to capture the flag.**

- **Target Container:** `ctf-amar2244-level-30-crash-dump--swap-10ec8861.challenges.pentestgarage.com`
- **Access Interface:** Web TTYD Terminal (`http://...:80`)
- **Primary Attack Vector:** Forensic Swap File Artifact Analysis (`.swp`) & Credential Extraction

<div align="center">
  <img src="/images/walkthroughs/pg-crash-dump-swap-analysis/Screenshot_2026-10-23_03-25-45.png" alt="Pentest Garage Level 30 Crash Dump and Swap Analysis challenge briefing" width="750px">
  <br><i>Figure 1: Pentest Garage portal challenge overview for Level 30: Crash Dump & Swap Analysis (Medium, 150 pts).</i>
</div>

<br>

---

## 🛠️ Tools & Technologies Used
| Tool | Purpose in Challenge |
| :--- | :--- |
| **Linux Terminal** | Interactive shell interface to navigate the target file system. |
| **`ls` (with `-la`)** | Auditing directories to uncover hidden dotfiles and inspect permission bits. |
| **`file` utility** | Identifying raw file signatures and binary MIME metadata. |
| **`strings`** | Extracting printable ASCII text sequences from uncompiled binary swap files. |
| **`base64`** | Decoding the recovered active authorization bearer token. |

<br>

---

## 🗺️ MITRE ATT&CK® Enterprise Mapping
| Tactic | Technique ID | Technique Name | Description in Challenge |
| :--- | :--- | :--- | :--- |
| **Discovery** | `T1083` | File and Directory Discovery | Enumerating `/var/backups` to discover the uncommitted hidden swap artifact. |
| **Collection** | `T1005` | Data from Local System | Forensically extracting uncommitted in-memory buffer data from `.secret_credentials.txt.swp`. |
| **Credential Access** | `T1552.001` | Unsecured Credentials: Credentials in Files | Recovering the active plaintext root bearer authorization token stored in world-readable buffers. |
| **Defense Evasion** | `T1140` | Deobfuscate / Decode Files or Information | Decoding the Base64-encoded bearer token to reveal the plain CTF flag. |

<br>

---

## 🔍 1. Initial Reconnaissance & Challenge Briefing

Upon launching the challenge container, we connect to the web terminal environment as the unprivileged `student` user. We begin by listing our current working directory and reviewing the mission instructions in `README.txt`:

```bash
ls
cat README.txt
```

**Briefing Output:**
```text
==============================================================
Level 30: Forensic Recovery & Unsaved Buffer Analysis
==============================================================
A system engineer's SSH session was forcefully terminated during an
unsaved document update. The changes were never committed to the
primary file on disk.

Perform filesystem artifact analysis to locate residual editor buffer
dumps or crash recovery files, unpack the data, and extract the
bearer authorization token.
==============================================================
```

The briefing clarifies the scenario: an administrator's session crashed while editing a file, leaving temporary editor recovery data on the filesystem before changes could be saved to disk.

<br>

---

## ⚡ 2. Forensic Investigation & Swap Buffer Extraction

### 📂 Step 1: Enumerating `/var/backups`
As highlighted in the challenge description, the administrator was actively updating a recovery document located in `/var/backups`. We navigate to or inspect the directory using `ls -la`:

```bash
ls -la /var/backups
```

**Output:**
```text
total 4
drwxr-xr-x. 1 root root   41 Oct 23 07:14 .
drwxr-xr-x. 1 root root   21 Aug 10 14:58 ..
-rw-r--r--. 1 root root 1789 Oct 23 07:14 .secret_credentials.txt.swp
```

### 🔬 Understanding Vim Swap Files (`.swp`)
Notice that the primary file (`secret_credentials.txt`) does not exist on disk because the edits were never formally written. However, a hidden dotfile named `.secret_credentials.txt.swp` is present with world-readable permissions (`-rw-r--r--`).

When Vim opens a file for editing, it creates an auxiliary swap file to maintain in-flight buffer modifications and undo history. If Vim crashes, the `.swp` file remains as a persistent forensic artifact.

We verify the file signature using the `file` command:

```bash
file /var/backups/.secret_credentials.txt.swp
```

**Output:**
```text
/var/backups/.secret_credentials.txt.swp: Vim swap file, version 8.2, pid 0
```

---

### 📜 Step 2: Extracting Buffer Contents with `strings`
Because `.swp` files contain binary header data alongside text buffer blocks, we use the `strings` command with the `-a` (scan entire file) flag to extract all readable ASCII sequences:

```bash
strings -a /var/backups/.secret_credentials.txt.swp
```

**Extracted Forensic Artifacts:**
```text
b0VIM 8.2
/* INTERNAL DISASTER RECOVERY DOCUMENT */
Operator: root
Node: production-core-01
Notice: If credentials fail, decode the following active bearer token:
AUTH_TOKEN=Q1RGe1BuYjRxc0ozeWNsZlFqV2pRS2xAbZaLjE9
/* END RECOVERY BUFFER */
```

We successfully recover the unsaved document text, identifying an active administrative bearer token:
```text
AUTH_TOKEN=Q1RGe1BuYjRxc0ozeWNsZlFqV2pRS2xAbZaLjE9
```

---

### 🔓 Step 3: Decoding the Bearer Token
The recovered token ends with Base64 padding indicators. We pipe the token string into `base64 -d` to decode it:

```bash
printf '%s' 'Q1RGe1BuYjRxc0ozeWNsZlFqV2pRS2xAbZaLjE9' | base64 -d
```

**Decoded Output:**
```text
CTF{Pnb4qsJ3yclfQjWjQKlAbZaLJ}
```

<div align="center">
  <img src="/images/walkthroughs/pg-crash-dump-swap-analysis/Screenshot_2026-10-23_03-18-30.png" alt="Terminal session executing ls, file, strings, and base64 decode to reveal the flag" width="850px">
  <br><i>Figure 2: Complete terminal workflow demonstrating swap file discovery, strings extraction, and Base64 decoding.</i>
</div>

<br>

---

## 🏁 3. Captured Flag

```text
CTF{Pnb4qsJ3yclfQjWjQKlAbZaLJ}
```

<br>

---

## 🛡️ 4. Vulnerability Risk Ratings & Defensive Hardening

### 📊 CVSS v3.1 Findings Matrix
| Finding | Severity | CVSS v3.1 Score | Vector String |
| :--- | :---: | :---: | :--- |
| **World-Readable Permissions on Administrative Swap Files (`.swp`)** | 🟡 **Medium** | **5.5** | `CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N` |
| **Unencrypted Sensitive Authentication Tokens Stored in Working Memory** | 🟡 **Medium** | **5.5** | `CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N` |

<br>

<details>
<summary><b>Click to expand root cause analysis & secure implementation guide</b></summary>
<br>

### 📌 1. Vulnerability Root Cause
- **Default Directory Swap Creation:** By default, text editors like Vim create swap files in the same directory as the target document. If an administrative session has default umask permissions (e.g. `022`), the generated `.swp` file is created with mode `0644` (`-rw-r--r--`), permitting any unprivileged local user to read in-flight buffers.
- **Orphaned Crash Residue:** When an interactive terminal or SSH connection is terminated abruptly, swap files persist indefinitely until manually cleared or recovered, creating a persistent credential leakage window.

---

### 🔒 2. Remediation & Hardening Strategies

#### A. Centralize and Restrict Vim Swap Directories
Configure Vim to write all swap files to a centralized, root-restricted directory rather than the current working directory. Add the following directives to `/etc/vim/vimrc` or `~/.vimrc`:

```vim
" Create a secure directory restricted to the current user
" set directory=/home/user/.vim/swap//
set directory=~/.vim/swap//

" Ensure the directory exists with 0700 permissions:
" mkdir -p ~/.vim/swap && chmod 700 ~/.vim/swap
```

#### B. Restrict Administrative Umask
Ensure administrative accounts enforce a restrictive umask (`077`) so that all newly created files and temporary editor buffers are accessible exclusively by the owner:

```bash
# In /root/.bashrc or /etc/profile.d/umask.sh
umask 077
```

#### C. In-Memory / No-Swap Editing for Sensitive Files
When editing sensitive files containing keys, tokens, or passwords, disable swap file creation entirely using the `-n` flag:

```bash
vim -n /path/to/sensitive_file.txt
```
Or within Vim:
```vim
:set noswapfile
```

#### D. Automated Orphan Swap File Auditing
Implement a periodic maintenance job or monitoring rule to detect and clean orphaned swap files:

```bash
# Locate orphaned vim swap files older than 7 days
find /var/backups /tmp -type f -name ".*.sw[p-z]" -mtime +7 -delete
```

</details>

<br>

---

## 🧠 5. Key Learnings & Takeaways
- **Swap Files are High-Value Forensic Artifacts:** In-flight modifications and unsaved recovery documents often leak secrets that never reach the final committed file on disk.
- **Always Audit Hidden Dotfiles:** Using `ls -la` in forensic and privilege escalation audits frequently uncovers hidden swap files (`.swp`, `.swo`, `.swn`), temporary backup files (`~`, `.bak`), and editor crash dumps.
- **Binary Inspection with `strings`:** Complex file parsers are not always required; simple CLI utilities like `strings` can rapidly surface sensitive tokens embedded within proprietary binary file formats.

---
<div align="center">
  <i>Walkthrough completed on 23 October 2026. Documented for Pentest Garage Portfolio.</i>
</div>
