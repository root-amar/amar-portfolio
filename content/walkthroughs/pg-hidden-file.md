

<br>

<div align="center">
  <h1>🐧 Hidden file Walkthrough 🐧</h1>
  <p><b>Platform:</b> Pentest Garage | <b>Category:</b> Linux Basic | <b>Difficulty:</b> Easy</p>
  <p><i>Date Completed: 01 October 2026</i></p>
</div>

---

## 🎯 Objective
> **Familiarize yourself with listing hidden files in a Linux directory to find the secret flag.**

<br>

## 🛠️ Tools Used
| Tool | Purpose |
| :--- | :--- |
| **Linux Terminal** | Command line interface to interact with the operating system. |
| **`ls` command** | Listing directory contents. |
| **`cat` command** | Reading the contents of a file. |

<br>

## 🔍 1. Reconnaissance & Enumeration

Upon logging into the machine as the `student` user, we start by checking the files available in our current directory using the `ls` command.

```bash
ls
```

This returns a single visible file: `instructions.txt`. Let's read it to see what we need to do.

```bash
cat instructions.txt
```
*Output: "Welcome! There is a hidden file in this directory. Use 'ls' with the right option to view hidden files."*

<br>

## 🚪 2. Exploitation & Access

In Linux, files that begin with a dot (`.`) are hidden by default. To view them, we must pass the `-a` (all) flag to the `ls` command. The `-l` flag is also useful as it displays the files in a long list format, showing permissions and ownership.

**Command used:**
```bash
ls -la
```

<div align="center">
  <img src="/images/walkthroughs/pg-hidden-file/Screenshot_2026-10-01_02-34-20.png" alt="Terminal Screenshot" width="700px">
  <br><i>Figure 1: Executing ls -la reveals the hidden .secret_flag file.</i>
</div>

In the output, alongside standard hidden files like `.bashrc` and `.profile`, we spot a file named `.secret_flag`. 

We can simply read its contents using the `cat` command:
```bash
cat .secret_flag
```

<br>

## 🏁 3. Flags

- **Flag:** `CTF{wgdJlv9du2htwPNt82JIq0Vgs}`

<br>

## 🧠 4. Key Learnings & Takeaways
- **Hidden Files in Linux:** Any file or directory name that starts with a dot (`.`) is considered hidden by the operating system.
- **The `ls -a` command:** This is a crucial command during enumeration to ensure you aren't missing hidden configuration files, secrets, or SSH keys (like `~/.ssh/`). 

---
<div align="center">
  <i>Walkthrough updated on 01 October 2026.</i>
</div>
