import { KnowledgeItem } from "@/types";

export const knowledgeItems: KnowledgeItem[] = [
  {
    id: "networking-fundamentals",
    domain: "Networking fundamentals",
    title: "TCP/IP Handshake, Subnetting & Network Protocols",
    summary:
      "Core principles of Layer 3/4 packet transmission, socket states, subnet CIDR calculation, and fundamental service protocols (DNS, ARP, DHCP, ICMP).",
    tags: ["TCP/IP", "Subnetting", "Wireshark", "Sockets"],
    keyTools: ["tcpdump", "wireshark", "ipcalc", "ss"],
    status: "Published Starter",
    content: [
      "Understanding the 3-Way Handshake (SYN -> SYN-ACK -> ACK) and connection termination sequences (FIN / RST).",
      "Network segmentation: Analyzing collision vs broadcast domains and evaluating default gateways.",
      "Analyzing unencrypted legacy protocols (HTTP, Telnet, FTP, SNMP v1/v2c) for cleartext credentials.",
      "Socket analysis on endpoints: Interpreting LISTEN, ESTABLISHED, TIME_WAIT, and CLOSE_WAIT states.",
    ],
  },
  {
    id: "linux-fundamentals",
    domain: "Linux",
    title: "Linux Architecture, Permissions & Filesystem Internals",
    summary:
      "Essential command-line proficiency, standard Unix permission models (rwx, SUID, SGID, Sticky Bit), process isolation, and /proc filesystem inspection.",
    tags: ["Linux", "SUID", "POSIX", "Bash", "ProcFS"],
    keyTools: ["find", "chmod", "lsof", "journalctl"],
    status: "Published Starter",
    content: [
      "File permissions deep-dive: Understanding octal notation, default umasks, and special bits (4000 SUID, 2000 SGID).",
      "The procfs virtual filesystem: Reading /proc/$PID/environ, /proc/version, and /proc/net/tcp for live forensic triage.",
      "Standard Unix stream manipulation: Mastering redirection (stdin, stdout, stderr), pipes, tr, awk, and sed.",
      "Automated tasks and process management: Auditing /etc/cron.*, /etc/crontab, systemd timers, and running services.",
    ],
  },
  {
    id: "reconnaissance-enumeration",
    domain: "Reconnaissance and enumeration",
    title: "Host Discovery, Port Fingerprinting & Attack Surface Mapping",
    summary:
      "Structured methodologies for passive intelligence gathering, non-intrusive port scanning, banner grabbing, and DNS/vhost enumeration.",
    tags: ["Nmap", "Feroxbuster", "DNS", "Recon"],
    keyTools: ["nmap", "feroxbuster", "gobuster", "whois", "dig"],
    status: "Published Starter",
    content: [
      "Port scanning phase: Conducting initial SYN stealth scans (-sS) followed by focused version detection (-sV -sC -O).",
      "Web content discovery: Fuzzing directories, extensions, and backup artifacts using recursive wordlists.",
      "Virtual host and subdomain routing: Fuzzing HTTP Host headers to uncover internal development portals.",
      "Protocol banner inspection: Identifying unpatched service versions across SSH, FTP, SMTP, and SMB.",
    ],
  },
  {
    id: "web-application-security",
    domain: "Web application security",
    title: "OWASP Top 10, Injection Vectors & Access Control Testing",
    summary:
      "Methodical testing of client-server web applications: input validation boundaries, authorization logic, session integrity, and template engines.",
    tags: ["OWASP", "Burp Suite", "SSTI", "IDOR", "RCE"],
    keyTools: ["burp-suite", "caido", "curl", "ffuf"],
    status: "Published Starter",
    content: [
      "Server-Side Template Injection (SSTI): Identifying reflection in template engines (Jinja2, Twig, Nunjucks) and escalating to RCE.",
      "Broken Access Control (IDOR): Testing unauthorized state changes by manipulating object identifiers and session tokens.",
      "Arbitrary File Upload: Bypassing client-side checks, MIME verification, and double extensions to achieve remote code execution.",
      "OS Command Injection: Auditing endpoints that pass unsanitized input to system shells, testing delimiters and escapes.",
    ],
  },
  {
    id: "sql-injection",
    domain: "SQL injection",
    title: "SQLi Vulnerability Mechanisms & Extraction Techniques",
    summary:
      "In-depth analysis of in-band, error-based, blind boolean, and time-based SQL injection across MySQL, PostgreSQL, SQLite, and MSSQL.",
    tags: ["SQLi", "Databases", "Authentication Bypass", "Exfiltration"],
    keyTools: ["sqlmap", "sqlite3", "mysql-client"],
    status: "Published Starter",
    content: [
      "Authentication bypass: Logic manipulation in WHERE clauses (e.g., ' OR 1=1 --) against legacy authentication forms.",
      "UNION-based extraction: Determining column counts with ORDER BY and aligning data types for database schema dumping.",
      "Blind SQL Injection: Inferring data character-by-character using conditional responses or injected sleep() delays.",
      "Database-specific code execution: Utilizing MSSQL xp_cmdshell, MySQL INTO OUTFILE, or PostgreSQL COPY PROGRAM.",
    ],
  },
  {
    id: "privilege-escalation",
    domain: "Privilege escalation",
    title: "Local Privilege Escalation (LPE) in Linux & Windows",
    summary:
      "Systematic evaluation of misconfigured permissions, sudo capabilities, GTFOBins, scheduled jobs, token impersonation, and kernel vulnerabilities.",
    tags: ["PrivEsc", "GTFOBins", "Cron", "Tokens", "Windows"],
    keyTools: ["linpeas", "winpeas", "sudo", "whoami /priv"],
    status: "Published Starter",
    content: [
      "Sudo privilege analysis: Checking sudo -l for unquoted paths, wildcards, and executable binaries listed in GTFOBins.",
      "Cron and Scheduled Tasks: Finding world-writable root scripts, PATH hijacking vectors, and unquoted service paths.",
      "Linux capabilities and SUID: Auditing setuid binaries with find / -perm -4000 for non-standard administrative wrappers.",
      "Windows token impersonation: Exploiting SeImpersonatePrivilege / SeAssignPrimaryTokenPrivilege to escalate to SYSTEM.",
    ],
  },
  {
    id: "active-directory",
    domain: "Active Directory",
    title: "Enterprise Identity, Kerberos Authentication & Domain Attacks",
    summary:
      "Active Directory architecture, Kerberos authentication flow, AS-REP Roasting, DCSync replication abuse, and Pass-the-Hash lateral movement.",
    tags: ["Active Directory", "Kerberos", "BloodHound", "LDAP", "AS-REP Roasting", "DCSync"],
    keyTools: ["kerbrute", "impacket", "john-the-ripper", "evil-winrm", "smbclient"],
    status: "Demonstrated in Labs",
    content: [
      "Demonstrated Attack: Kerberos pre-authentication enumeration (Kerbrute userenum) and AS-REP Roasting against unconstrained service accounts (Impacket GetNPUsers).",
      "Demonstrated Attack: Extracting base64-encoded backup administrator credentials from SMB network shares and performing DRSUAPI DCSync password hash extraction from NTDS.DIT.",
      "Demonstrated Attack: Pass-the-Hash authentication via Evil-WinRM to execute administrative commands and recover root domain flags.",
      "Defensive Hardening: Enforcing Kerberos pre-authentication (DONT_REQ_PREAUTH audit), restricting DS-Replication rights, and disabling legacy NTLM protocols.",
    ],
  },
  {
    id: "security-reporting",
    domain: "Security reporting and remediation",
    title: "Threat Modeling, CVSS v3.1 Scoring & Defensive Remediation",
    summary:
      "Writing actionable, professional penetration testing reports: mapping to MITRE ATT&CK, calculating verifiable CVSS metrics, and prescribing code fixes.",
    tags: ["Reporting", "CVSS v3.1", "MITRE ATT&CK", "Remediation"],
    keyTools: ["cvss-calculator", "mitre-navigator", "markdown"],
    status: "Published Starter",
    content: [
      "CVSS v3.1 calculation: Methodically assessing Attack Vector, Complexity, Privileges Required, and Impact (CIA triad).",
      "MITRE ATT&CK mapping: Categorizing findings under official Tactics (TA0001 - TA0040) and Techniques (T1000 - T1600).",
      "Writing for dual audiences: Crafting high-level Executive Summaries for management and technical steps for engineering.",
      "Actionable remediation: Providing side-by-side vulnerable vs secure code implementations rather than vague guidance.",
    ],
  },
];

