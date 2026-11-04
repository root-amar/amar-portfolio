

<br>

<div align="center">
  <h1>🗜️ Level 16: Multi-layer Decompression Walkthrough 🗜️</h1>
  <p><b>Platform:</b> Pentest Garage | <b>Category:</b> Linux Beginner | <b>Difficulty:</b> Easy | <b>Points:</b> 100</p>
  <p><i>Date Completed: 26 October 2026</i></p>

[![Platform - Pentest Garage](https://img.shields.io/badge/Platform-Pentest%20Garage-blue?style=flat-square&logo=hackthebox)](https://pentestgarage.com)
[![Category - Linux Beginner](https://img.shields.io/badge/Category-Linux%20Beginner-green?style=flat-square&logo=linux)](../../README.md)
[![Difficulty - Easy](https://img.shields.io/badge/Difficulty-Easy%20(100%20pts)-brightgreen?style=flat-square)](./README.md)
[![MITRE ATT&CK](https://img.shields.io/badge/MITRE%20ATT%26CK-T1140%20%7C%20T1005-red?style=flat-square)](https://attack.mitre.org/)
</div>

---

## 🎯 Target & Mission Objective
> **Analyze an iteratively packed binary blob (`compressed.bin`) nested within multiple compression layers. Perform signature-based format identification using `file`, methodically strip away successive compression wrappers (`xz`, `bzip2`, `gzip`, and `tar`), extract the hidden archive contents, and capture the flag within `flag.txt`.**

- **Target Container:** `ctf-amar2244-level-16-multi-layer-deco-7154e636.challenges.pentestgarage.com`
- **Access Interface:** Web TTYD Terminal (`http://...:80`)
- **Primary Attack Vector:** Recursive Archive Analysis & Decompression Pipeline Reversal

<div align="center">
  <img src="/images/walkthroughs/level-16-multi-layer-decompression/Screenshot_2026-10-26_03-05-39.png" alt="Pentest Garage Level 16 Multi-layer Decompression challenge briefing" width="750px">
  <br><i>Figure 1: Pentest Garage portal challenge overview for Level 16: Multi-layer Decompression (Easy, 100 pts).</i>
</div>

<br>

---

## 🛠️ Tools & Technologies Used
| Tool | Purpose in Challenge |
| :--- | :--- |
| **Linux Terminal** | Command line environment for archive inspection and extraction commands. |
| **`file`** | Analyzing raw magic bytes to reliably determine true file types regardless of extension. |
| **`xz` (`-dc`)** | Decompressing LZMA2/XZ encoded data streams to stdout. |
| **`bzip2` (`-dc`)** | Decompressing Burrows-Wheeler block sorting compression streams. |
| **`gzip` (`-dc`)** | Decompressing DEFLATE / Lempel-Ziv formatted data. |
| **`tar` (`-tf` / `-xf`)** | Inspecting index tables and extracting POSIX archive payloads. |

<br>

---

## 🗺️ MITRE ATT&CK® Enterprise Mapping
| Tactic | Technique ID | Technique Name | Description in Challenge |
| :--- | :--- | :--- | :--- |
| **Discovery** | `T1083` | File and Directory Discovery | Locating `compressed.bin` and auditing extracted archive structures. |
| **Collection** | `T1005` | Data from Local System | Accessing local nested binary artifacts stored within the home directory. |
| **Defense Evasion** | `T1140` | Deobfuscate / Decode Files or Information | Systematically unpacking multi-layered archive compression formats. |
| **Execution** | `T1059.004` | Command and Scripting Interpreter: Unix Shell | Chaining Unix stream decompression utilities (`xz`, `bzip2`, `gzip`, `tar`). |

<br>

---

## 🔍 1. Initial Reconnaissance & Workspace Audit

Connecting to the web terminal environment as the `student` user, we list our working directory:

```bash
ls
```

**Output:**
```text
README.txt  compressed.bin
```

We check the instructions in `README.txt`, which advise that `compressed.bin` is wrapped in multiple compression formats. To peel back each layer safely without overwriting files or corrupting the stream, we adopt a layer-by-layer extraction methodology.

<br>

---

## ⚡ 2. Step-by-Step Layer Decompression

### 📦 Layer 1: XZ Decompression
We query the magic bytes of `compressed.bin` using the `file` utility:

```bash
file compressed.bin
```

**Output:**
```text
compressed.bin: XZ compressed data, checksum CRC64
```

We decompress the XZ stream using `xz -dc` (decompress to standard output) and redirect the payload into `layer1.bin`:

```bash
xz -dc compressed.bin > layer1.bin
file layer1.bin
```

**Output:**
```text
layer1.bin: bzip2 compressed data, block size = 900k
```

<div align="center">
  <img src="/images/walkthroughs/level-16-multi-layer-decompression/Screenshot_2026-10-26_03-09-42.png" alt="Decompressing XZ archive and identifying bzip2 layer" width="750px">
  <br><i>Figure 2: Verifying XZ format, decompressing to layer1.bin, and identifying BZIP2 compression.</i>
</div>

<br>

---

### 📦 Layer 2: BZIP2 Decompression
With `layer1.bin` identified as a BZIP2 archive, we decompress it into `layer2.bin`:

```bash
bzip2 -dc layer1.bin > layer2.bin
file layer2.bin
```

**Output:**
```text
layer2.bin: gzip compressed data, was "stage1.tar", last modified: Mon Oct 26 07:05:41 2026, from Unix, original size modulo 2^32 10240
```

The header metadata explicitly notes the embedded original filename: `"stage1.tar"`.

<div align="center">
  <img src="/images/walkthroughs/level-16-multi-layer-decompression/Screenshot_2026-10-26_03-12-28.png" alt="Decompressing bzip2 layer to reveal gzip compressed tar archive" width="750px">
  <br><i>Figure 3: Unpacking layer1.bin via bzip2 to yield layer2.bin (GZIP format wrapping stage1.tar).</i>
</div>

<br>

---

### 📦 Layer 3: GZIP Decompression
Next, we expand the GZIP stream into `layer3.bin`:

```bash
gzip -dc layer2.bin > layer3.bin
file layer3.bin
```

**Output:**
```text
layer3.bin: POSIX tar archive (GNU)
```

We now have an uncompressed POSIX TAR tape archive.

---

### 📦 Layer 4: TAR Extraction & Flag Discovery
We inspect the table of contents of the archive using `tar -tf`:

```bash
tar -tf layer3.bin
```

**Output:**
```text
flag.txt
```

To extract the file cleanly into a dedicated destination folder without polluting our current directory:

```bash
mkdir -p extracted
tar -xf layer3.bin -C extracted
find extracted -type f
```

**Output:**
```text
extracted/flag.txt
```

We read the revealed flag:

```bash
cat extracted/flag.txt
```

<div align="center">
  <img src="/images/walkthroughs/level-16-multi-layer-decompression/Screenshot_2026-10-26_03-14-28.png" alt="Extracting tar archive and locating extracted/flag.txt" width="750px">
  <br><i>Figure 4: Unpacking GZIP layer, listing TAR archive index, and extracting flag.txt into extracted/.</i>
</div>

<br>

---

## 🚀 3. Advanced Stream Pipeline & Automation

### ⚡ Direct Single-Line Stream Pipeline
Because standard Unix decompression utilities support reading and writing over standard I/O pipes, all four operations can be chained into a single, memory-efficient pipeline that requires no intermediate disk files:

```bash
xz -dc compressed.bin | bzip2 -dc | gzip -dc | tar -xO flag.txt
```

### 🤖 Recursive Auto-Decompressor Script
In real-world security engagements and CTF challenges featuring hundreds of nested layers, manual extraction is inefficient. The following automated bash script dynamically identifies and unpacks nested archives until reaching plaintext:

```bash
#!/bin/bash
# auto_unpack.sh - Recursive archive unpacker
TARGET="${1:-compressed.bin}"

while true; do
  TYPE=$(file -b "$TARGET")
  echo "[+] Current Format: $TYPE"

  case "$TYPE" in
    *"XZ compressed"*)
      xz -dc "$TARGET" > temp_unpacked.bin && mv temp_unpacked.bin "$TARGET"
      ;;
    *"bzip2 compressed"*)
      bzip2 -dc "$TARGET" > temp_unpacked.bin && mv temp_unpacked.bin "$TARGET"
      ;;
    *"gzip compressed"*)
      gzip -dc "$TARGET" > temp_unpacked.bin && mv temp_unpacked.bin "$TARGET"
      ;;
    *"tar archive"*)
      tar -xf "$TARGET"
      echo "[*] TAR extracted. Found contents:"
      ls -la
      break
      ;;
    *"ASCII text"*)
      echo "[+] Plaintext reached!"
      cat "$TARGET"
      break
      ;;
    *)
      echo "[-] Unhandled format: $TYPE"
      break
      ;;
  esac
done
```

<br>

---

## 🏁 4. Flag Extraction Summary

| Step | File Checked | Format Detected (`file`) | Decompression Command |
| :---: | :--- | :--- | :--- |
| **Initial** | `compressed.bin` | XZ compressed data (CRC64) | `xz -dc compressed.bin > layer1.bin` |
| **Layer 1** | `layer1.bin` | bzip2 compressed data (900k) | `bzip2 -dc layer1.bin > layer2.bin` |
| **Layer 2** | `layer2.bin` | gzip compressed data (`stage1.tar`) | `gzip -dc layer2.bin > layer3.bin` |
| **Layer 3** | `layer3.bin` | POSIX tar archive (GNU) | `tar -xf layer3.bin -C extracted` |
| **Target** | `extracted/flag.txt` | ASCII text | `cat extracted/flag.txt` |

<br>

---

## 🛡️ 5. Vulnerability Risk Ratings & Defensive Hardening

### 📊 CVSS v3.1 Findings Matrix
| Finding | Severity | CVSS v3.1 Score | Vector String |
| :--- | :---: | :---: | :--- |
| **Reliance on Obscurity via Nested Compression Encoding** | 🟡 **Low / Informational** | **3.3** | `CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N` |
| **Potential Decompression Bomb (Zip Bomb) Vulnerability** | 🟡 **Medium** | **5.5** | `CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |

<br>

<details>
<summary><b>Click to expand defensive considerations & archive security guide</b></summary>
<br>

### 📌 1. Defensive Analysis: Compression is Not Encryption
- **Root Cause:** Developers and system operators sometimes mistake multi-layer compression or proprietary encoding for security. Compression algorithms do not implement keys, entropy derivation, or access control. Anyone with standard system binaries (`file`, `tar`, `gzip`) can trivially recover the cleartext.
- **Decompression Bombs:** Handling unauthenticated nested archives in production pipelines presents severe Denial-of-Service risks. A small compressed file can expand into hundreds of gigabytes, exhausting system disk and memory buffers.

---

### 🔒 2. Remediation & Secure Archival Practices
- **Cryptographic Protection:** Always encrypt sensitive backups using authenticated encryption (e.g. `gpg --symmetric --cipher-algo AES256` or `openssl enc -aes-256-gcm`) before compressing or transmitting.
- **Resource Limits in Automated Extractors:** Enforce strict file size limits and execution timeouts when parsing user-supplied archives in enterprise applications:
  ```bash
  # Restrict maximum output file size to 50MB during extraction
  ulimit -f 51200
  ```

</details>

<br>

---

## 🧠 6. Key Learnings & Takeaways
- **The `file` Utility is Invaluable:** File extensions in Linux are purely cosmetic; the `file` command inspects file magic bytes (signatures) to determine true internal structure.
- **Stdout Streaming with `-dc`:** Using the `-dc` flags with `xz`, `bzip2`, and `gzip` avoids deleting the original files while allowing direct piping into subsequent processing filters.
- **Targeted Directory Extraction with `tar -C`:** Always unpack archives into a dedicated directory (`tar -xf <archive> -C <dir>`) to avoid file collisions or overwriting existing workspace assets.

---
<div align="center">
  <i>Walkthrough completed on 26 October 2026. Documented for Pentest Garage Portfolio.</i>
</div>
