

<br>

<div align="center">
  <h1>🚨 Command Injection Walkthrough 🚨</h1>
  <p><b>Platform:</b> Pentest Garage | <b>Category:</b> Web Security | <b>Difficulty:</b> Medium</p>
  <p><i>Date Completed: 28 September 2026</i></p>
</div>

---

## 🎯 Objective
> **User input reaches the operating system with minimal validation. Discover the vulnerable parameter and execute arbitrary commands to retrieve the flag.**

<div align="center">
  <img src="/images/walkthroughs/pg-command-injection/Screenshot_2026-09-28_02-58-01.png" alt="Challenge Description" width="700px">
  <br><i>Figure 0: Challenge overview and details.</i>
</div>

<br>

## 🛠️ Tools Used
| Tool | Purpose |
| :--- | :--- |
| **Web Browser** | Initial enumeration and interacting with the web interface. |
| **Burp Suite** | Intercepting proxy traffic and utilizing the Repeater for payload injection. |

<br>

## 🔍 1. Reconnaissance & Enumeration

### 🌐 Web Interface
Upon navigating to the target (`http://ctf-amar2244-command-injection-5e5b26ff.challenges.pentestgarage.com`), we are presented with a simple interface containing three buttons: `Process list`, `whoami`, and `Network Information`. 

<div align="center">
  <img src="/images/walkthroughs/pg-command-injection/Screenshot_2026-09-28_03-00-21.png" alt="Web Interface" width="700px">
  <br><i>Figure 1: The target web application interface.</i>
</div>

<br>

### 🕵️ Traffic Interception
Clicking these buttons suggests backend command execution. We fire up **Burp Suite** to intercept the request and see what's happening under the hood.

<div align="center">
  <img src="/images/walkthroughs/pg-command-injection/Screenshot_2026-09-28_03-10-42.png" alt="Burp Proxy" width="700px">
  <br><i>Figure 2: Intercepting the POST request to /status.php.</i>
</div>

**Findings:**
- The application makes a `POST` request to `/status.php`.
- The vulnerable parameter is `status_command`.
- The application sends payloads like `status_command=ps+aux` directly to the server.

<br>

## 🚪 2. Exploitation & Remote Code Execution

We send the intercepted request to **Burp Suite Repeater** to systematically test for command injection.

### 🧪 Step 1: Confirming RCE
We first test the `status_command` parameter by sending a basic command like `ps`, as suggested by the web interface buttons.

<div align="center">
  <img src="/images/walkthroughs/pg-command-injection/Screenshot_2026-09-28_03-12-26.png" alt="Burp Repeater ps" width="700px">
  <br><i>Figure 3: Executing the ps command.</i>
</div>

Next, we modify the parameter to execute a simple directory listing (`ls`) to explore the system.

<div align="center">
  <img src="/images/walkthroughs/pg-command-injection/Screenshot_2026-09-28_03-13-53.png" alt="Burp Repeater ls" width="700px">
</div>

*The server responds with directory contents (`index.php`, `js`, `status.php`), confirming full OS Command Injection!*

<br>

### 🚩 Step 2: Retrieving the Flag
Now we explore the filesystem. We list the root directory (`ls /`):

<div align="center">
  <img src="/images/walkthroughs/pg-command-injection/Screenshot_2026-09-28_03-14-43.png" alt="Burp Repeater ls root" width="700px">
</div>

We spot a file named `flag.txt` in the root directory. Let's read it!

**Payload:** `status_command=cat /flag.txt`

<div align="center">
  <img src="/images/walkthroughs/pg-command-injection/Screenshot_2026-09-28_03-15-22.png" alt="Burp Repeater cat flag" width="700px">
</div>

<br>

## 🏆 3. The Flag

```text
ctf{c0mm4nd_!nj3ct!ons_ar3_b4d}
```

<br>

## 🛡️ 4. Vulnerability & Mitigation

<details>
<summary><b>Click to expand vulnerability details</b></summary>
<br>

**The Vulnerability:**
The application blindly accepts the `status_command` POST parameter and interpolates it into a system execution function (e.g., `system()` or `shell_exec()`) without any validation or sanitization.

**Impact:**
An attacker can execute arbitrary operating system commands, leading to complete system compromise, data exfiltration, or lateral movement.

**Mitigations:**
1. **Avoid OS Commands:** Use built-in language APIs instead of OS binaries.
2. **Strict Allowlisting:** Only accept predefined, hardcoded commands.
3. **Parameterization:** If execution is necessary, use functions that safely escape shell arguments (like `escapeshellarg()` in PHP).
</details>

---
<div align="center">
  <i>Walkthrough compiled successfully on 28 September 2026.</i>
</div>
