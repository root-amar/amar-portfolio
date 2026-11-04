

<br>

<div align="center">
  <h1>🔤 Level 14: Character Stream Translation Walkthrough 🔤</h1>
  <p><b>Platform:</b> Pentest Garage | <b>Category:</b> Linux Beginner | <b>Difficulty:</b> Easy | <b>Points:</b> 100</p>
  <p><i>Date Completed: 26 October 2026</i></p>

[![Platform - Pentest Garage](https://img.shields.io/badge/Platform-Pentest%20Garage-blue?style=flat-square&logo=hackthebox)](https://pentestgarage.com)
[![Category - Linux Beginner](https://img.shields.io/badge/Category-Linux%20Beginner-green?style=flat-square&logo=linux)](../../README.md)
[![Difficulty - Easy](https://img.shields.io/badge/Difficulty-Easy%20(100%20pts)-brightgreen?style=flat-square)](./README.md)
[![MITRE ATT&CK](https://img.shields.io/badge/MITRE%20ATT%26CK-T1140%20%7C%20T1005-red?style=flat-square)](https://attack.mitre.org/)
</div>

---

## 🎯 Target & Mission Objective
> **Analyze an intercepted communication stream (`ciphertext.txt`) captured from a Linux target host. Identify the rotational substitution cipher (Caesar / ROT13) obfuscating the payload, construct a Unix character stream translation pipeline using `tr`, and decode the ciphertext to reveal the hidden authorization flag.**

- **Target Container:** `ctf-amar2244-level-14-character-stream-4132ea87.challenges.pentestgarage.com`
- **Access Interface:** Web TTYD Terminal (`http://...:80`)
- **Primary Attack Vector:** Cryptographic Obfuscation Reversal via Character Stream Translation (`tr`)

<div align="center">
  <img src="/images/walkthroughs/pg-character-stream-translation/Screenshot_2026-10-26_02-51-09.png" alt="Pentest Garage Level 14 Character Stream Translation challenge briefing" width="750px">
  <br><i>Figure 1: Pentest Garage portal challenge overview for Level 14: Character Stream Translation (Easy, 100 pts).</i>
</div>

<br>

---

## 🛠️ Tools & Technologies Used
| Tool | Purpose in Challenge |
| :--- | :--- |
| **Linux Terminal** | Command line interface for system navigation and pipeline execution. |
| **`cat`** | Inspecting the raw intercepted file stream (`ciphertext.txt`). |
| **`tr` (Translate)** | Performing 1-to-1 character range mapping and substitution transformations. |
| **`printf`** | Formatting input streams for pipeline validation and targeted testing. |

<br>

---

## 🗺️ MITRE ATT&CK® Enterprise Mapping
| Tactic | Technique ID | Technique Name | Description in Challenge |
| :--- | :--- | :--- | :--- |
| **Discovery** | `T1083` | File and Directory Discovery | Locating `ciphertext.txt` within the user workspace. |
| **Collection** | `T1005` | Data from Local System | Accessing intercepted communication data stored on disk. |
| **Defense Evasion** | `T1140` | Deobfuscate / Decode Files or Information | Reversing ROT13 substitution obfuscation using character set translation. |
| **Execution** | `T1059.004` | Command and Scripting Interpreter: Unix Shell | Chaining standard Unix command line filters (`cat`, `tr`) to extract the flag. |

<br>

---

## 🔍 1. Initial Reconnaissance & Ciphertext Inspection

Connecting to the web terminal drops us into the unprivileged `student` account environment. We begin by listing the contents of our working directory:

```bash
ls
```

**Output:**
```text
README.txt  ciphertext.txt
```

We inspect the intercepted communication file `ciphertext.txt`:

```bash
cat ciphertext.txt
```

**Ciphertext Output:**
```text
--- INTERCEPTED ENCRYPTED STREAM ---
PGS{p8PlaDrLbmAb8ToXNvy8IKY72}
------------------------------------
```

<div align="center">
  <img src="/images/walkthroughs/pg-character-stream-translation/Screenshot_2026-10-26_02-50-16.png" alt="Terminal session viewing intercepted stream in ciphertext.txt" width="750px">
  <br><i>Figure 2: Inspecting ciphertext.txt reveals an obfuscated flag starting with the PGS{...} prefix.</i>
</div>

<br>

### 🔬 Cryptographic Analysis
Notice the prefix of the intercepted token:
- Observed Prefix: `PGS{`
- Standard CTF Format: `CTF{`

Examining the alphabetical distance between corresponding letters:
- `P` (16) $\rightarrow$ `C` (3): Shift of **13** backwards ($16 - 13 = 3$)
- `G` (7) $\rightarrow$ `T` (20): Shift of **13** forwards ($7 + 13 = 20$)
- `S` (19) $\rightarrow$ `F` (6): Shift of **13** backwards ($19 - 13 = 6$)

Because $13 + 13 = 26$ (the length of the English alphabet), **ROT13** is symmetric: applying the cipher twice restores the original plaintext ($E(E(M)) = M$). Numbers and punctuation remain unaltered.

<br>

---

## ⚡ 2. Character Stream Translation with `tr`

The standard Unix utility `tr` (translate) reads from standard input, maps characters from a source set (`SET1`) to a replacement set (`SET2`), and writes the transformed stream to standard output.

### 📜 Constructing the Translation Map
To implement a 13-position alphabetical rotation:
- Uppercase Set: `'A-Z'` mapped to `'N-ZA-M'`
- Lowercase Set: `'a-z'` mapped to `'n-za-m'`

Combined translation argument:
```text
'A-Za-z' -> 'N-ZA-Mn-za-m'
```

### 🧪 Method A: Targeted Flag String Translation
We first verify the substitution rule by feeding the isolated flag token through `printf`:

```bash
printf '%s\n' 'PGS{p8PlaDrLbmAb8ToXNvy8IKY72}' | tr 'A-Za-z' 'N-ZA-Mn-za-m'
```

**Decoded Token:**
```text
CTF{c8CynQeYozNo8GbKAIl8VXL72}
```

---

### 📂 Method B: Translating the Entire File Stream
We pipe the entire file through `tr` to decode the full stream:

```bash
cat ciphertext.txt | tr 'A-Za-z' 'N-ZA-Mn-za-m'
```

**Decoded Stream Output:**
```text
--- VAGREPRCGREQ RAPELCGRQ FGERNZ ---
CTF{c8CynQeYozNo8GbKAIl8VXL72}
------------------------------------
```

<div align="center">
  <img src="/images/walkthroughs/pg-character-stream-translation/Screenshot_2026-10-26_03-02-14.png" alt="Terminal session executing tr command to decode ROT13 ciphertext to plain flag" width="750px">
  <br><i>Figure 3: Executing character stream translation with tr to decode the ROT13 ciphertext and capture the flag.</i>
</div>

<br>

---

## 🏁 3. Captured Flag

```text
CTF{c8CynQeYozNo8GbKAIl8VXL72}
```

<br>

---

## 🛡️ 4. Vulnerability Risk Ratings & Defensive Hardening

### 📊 CVSS v3.1 Findings Matrix
| Finding | Severity | CVSS v3.1 Score | Vector String |
| :--- | :---: | :---: | :--- |
| **Use of Insecure/Obsolete Substitution Encoding (ROT13/Caesar)** | 🟡 **Medium** | **5.5** | `CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N` |
| **Cleartext Transmission of Confidential Authorization Tokens** | 🟡 **Medium** | **5.5** | `CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N` |

<br>

<details>
<summary><b>Click to expand root cause analysis & secure implementation guide</b></summary>
<br>

### 📌 1. Vulnerability Root Cause
- **Obfuscation vs. Encryption:** ROT13 and Caesar ciphers do not incorporate cryptographic keys, nonce values, or authentication tags. They provide simple obfuscation (security through obscurity) that offers zero confidentiality against attackers with basic terminal tools.
- **Predictable Alphabet Mapping:** Fixed substitution tables are trivially broken using frequency analysis or known-plaintext heuristics (such as anticipating common protocol headers or flag formats like `CTF{`).

---

### 🔒 2. Secure Implementation & Remediation

#### A. Employ Modern Authenticated Encryption (AEAD)
Never rely on monoalphabetic substitution or base encoding to protect confidential records. Utilize industry-standard symmetric encryption algorithms such as **AES-256-GCM** or **ChaCha20-Poly1305**:

```bash
# Encrypting files using OpenSSL AES-256-GCM with a strong passphrase
openssl enc -aes-256-gcm -pbkdf2 -iter 100000 -in sensitive.txt -out sensitive.enc
```

#### B. Transport Security (TLS / SSH)
Ensure data streams in transit are encapsulated within authenticated protocols (TLS 1.3, SSHv2) rather than transmitting unencrypted or weakly-masked character streams over standard channels.

</details>

<br>

---

## 🧠 5. Key Learnings & Takeaways
- **The Utility of `tr` in CTFs:** The Unix `tr` command is one of the fastest and most lightweight utilities for character translation, case transformations, and Caesar cipher decoding directly on the command line.
- **Symmetric Nature of ROT13:** Because ROT13 rotates by half the 26-character Latin alphabet, decoding and encoding use the exact same transformation logic (`A-Za-z` $\rightarrow$ `N-ZA-Mn-za-m`).
- **Heuristic Pattern Matching:** Identifying standard flag framing (`PGS{` $\rightarrow$ `CTF{`) immediately provides the shift value required to crack simple rotational ciphers without external tooling.

---
<div align="center">
  <i>Walkthrough completed on 26 October 2026. Documented for Pentest Garage Portfolio.</i>
</div>
