export type ECPPTStatus = "Planned" | "In Progress" | "Completed";

export type ECPPTDifficulty = "Foundational" | "Intermediate" | "Advanced";

export interface ECPPTTask {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

export interface ECPPTEvidence {
  id: string;
  title: string;
  imagePath: string;
  caption: string;
  capturedAt?: string;
}

export interface ECPPTRefLink {
  label: string;
  href: string;
  type: "knowledge" | "writeup";
  note?: string;
}

export interface ECPPTResource {
  label: string;
  href: string;
  category: "Reference" | "Methodology" | "Documentation";
}

export interface ECPPTModule {
  id: string;
  number: string;
  title: string;
  domain: string;
  summary: string;
  learningObjectives: string[];
}

export interface ECPPTRoom {
  slug: string;
  moduleId: string;
  moduleNumber: string;
  title: string;
  description: string;
  scenario: string;
  learningObjectives: string[];
  difficulty: ECPPTDifficulty;
  environment: string;
  status: ECPPTStatus;
  toolsUsed: string[];
  tasks: ECPPTTask[];
  notes: string[];
  evidence: ECPPTEvidence[];
  walkthroughSlug?: string;
  markdownFile?: string;
  remediation: string[];
  resources: ECPPTResource[];
  relatedNotes: ECPPTRefLink[];
  relatedWriteups: ECPPTRefLink[];
  updatedAt?: string;
  completedAt?: string;
}

export const ecpptProjectMeta = {
  title: "eCPPT — Penetration Testing Preparation",
  shortTitle: "eCPPT",
  fullCertificationName: "eLearnSecurity Certified Professional Penetration Tester (eCPPT)",
  trackCode: "PTP / eCPPT",
  platform: "INE Security (Independent Practice)",
  logoPath: "/image/ecppt-logo.png",
  logoAlt: "Custom eCPPT penetration tester shield badge",
  introduction:
    "An independent practical learning and documentation space focused on professional penetration-testing methodologies, exploitation techniques, security assessments and real-world lab environments, aligned with my eCPPT preparation.",
  disclaimer:
    "All rooms, modules, and study notes in this workspace reflect independent hands-on preparation and original technical documentation. They are distinct from official INE courseware, and the custom artwork serves solely as a personal portfolio identifier rather than an official certification credential.",
  repoUrl: "https://github.com/root-amar/INE",
};

export const ecpptDomains = [
  {
    title: "Network & Infrastructure Assessment",
    description:
      "Multi-subnet host discovery, service enumeration, protocol auditing, and controlled exploitation across Linux and Windows servers.",
  },
  {
    title: "Privilege Escalation & Post-Exploitation",
    description:
      "Auditing SUID/capabilities, sudo rules, cron automation, Windows token privileges, service permissions, and credential extraction.",
  },
  {
    title: "Active Directory & Pivoting",
    description:
      "Kerberos authentication abuse, BloodHound path mapping, SOCKS proxying, port forwarding, and multi-hop lateral movement.",
  },
  {
    title: "Web Security & Professional Reporting",
    description:
      "Manual web attack surface validation, exploit chaining, CVSS v3.1 risk rating, and remediation-focused engagement reporting.",
  },
];

export const ecpptCurriculumObjectives: string[] = [
  "Perform structured passive and active reconnaissance across multi-host networks",
  "Enumerate network protocols, RPC interfaces, SMB shares, and custom web services",
  "Identify and exploit web application flaws including injection and access control bypasses",
  "Validate vulnerabilities manually and adapt public proof-of-concept exploits safely",
  "Escalate privileges on hardened Linux and Windows hosts through systematic auditing",
  "Execute Active Directory enumeration, credential attacks, and lateral movement",
  "Establish encrypted SSH/SOCKS tunnels and pivot cleanly through segmented subnets",
  "Produce structured penetration testing deliverables with reproducible evidence and fixes",
];

/**
 * 10 structured learning modules aligned with eCPPT preparation.
 * Module status is derived dynamically from the rooms inside each module.
 */
export const ecpptModules: ECPPTModule[] = [
  {
    id: "mod-01-recon",
    number: "01",
    title: "Information Gathering and Reconnaissance",
    domain: "Reconnaissance",
    summary:
      "Passive intelligence gathering, DNS zone enumeration, subdomain discovery, and organizational target profiling prior to active exploitation.",
    learningObjectives: [
      "Collect domain, DNS, ASN, and exposed metadata without alerting defensive sensors",
      "Correlate public web artifacts, certificate transparency logs, and virtual hosts",
    ],
  },
  {
    id: "mod-02-scanning",
    number: "02",
    title: "Network Scanning and Enumeration",
    domain: "Enumeration",
    summary:
      "Systematic TCP/UDP port discovery, banner analysis, SMB/RPC/SNMP interrogation, and identifying firewall filtering behavior.",
    learningObjectives: [
      "Execute staged Nmap port sweeps and targeted NSE script enumeration",
      "Extract shares, user lists, and service versions from SMB, FTP, SSH, and SNMP",
    ],
  },
  {
    id: "mod-03-web-app",
    number: "03",
    title: "Web Application Penetration Testing",
    domain: "Web Security",
    summary:
      "Manual proxy interception, authentication/session auditing, injection vectors (SQLi, command injection, SSTI), and file inclusion.",
    learningObjectives: [
      "Map hidden routes, API verbs, and client-side logic using Burp Suite and fuzzers",
      "Exploit input validation flaws and chain web weaknesses into host access",
    ],
  },
  {
    id: "mod-04-vuln-exploit",
    number: "04",
    title: "Vulnerability Assessment and Exploitation",
    domain: "Exploitation",
    summary:
      "Evaluating discovered services against CVE advisories, inspecting exploit source code, and establishing reliable interactive shells.",
    learningObjectives: [
      "Verify service vulnerabilities manually and eliminate false-positive scanner output",
      "Adapt Python/Ruby/C exploits safely for target architecture and network constraints",
    ],
  },
  {
    id: "mod-05-linux-privesc",
    number: "05",
    title: "Linux Privilege Escalation",
    domain: "Privilege Escalation",
    summary:
      "Local enumeration of SUID/SGID binaries, sudo rules, cron jobs, Linux capabilities, writable system files, and PATH hijacking.",
    learningObjectives: [
      "Audit SUID/SGID binaries and capability sets against GTFOBins abuse patterns",
      "Identify unsafe sudoers permissions, cron wildcards, and writable PATH directories",
    ],
  },
  {
    id: "mod-06-windows-privesc",
    number: "06",
    title: "Windows Privilege Escalation",
    domain: "Privilege Escalation",
    summary:
      "Windows service permissions, unquoted service paths, token impersonation (SeImpersonatePrivilege), registry autoruns, and credential stores.",
    learningObjectives: [
      "Inspect token privileges, AlwaysInstallElevated policies, and service ACLs",
      "Leverage named-pipe impersonation and credential harvesting to attain SYSTEM",
    ],
  },
  {
    id: "mod-07-active-directory",
    number: "07",
    title: "Active Directory Security",
    domain: "Active Directory",
    summary:
      "Domain reconnaissance, BloodHound attack paths, Kerberos attacks (AS-REP Roasting, Kerberoasting), ACL abuse, and DCSync.",
    learningObjectives: [
      "Enumerate users, SPNs, delegation settings, and ACLs within an AD forest",
      "Chain Kerberos ticket extraction and replication permissions toward Domain Admin",
    ],
  },
  {
    id: "mod-08-pivoting",
    number: "08",
    title: "Pivoting and Lateral Movement",
    domain: "Network Pivoting",
    summary:
      "Routing traffic across dual-homed bastion hosts using SSH dynamic port forwarding, Chisel, Ligolo-ng, and Metasploit autoroute.",
    learningObjectives: [
      "Discover internal non-routable subnets from compromised perimeter hosts",
      "Chain SOCKS proxies and port forwards to reach isolated internal services",
    ],
  },
  {
    id: "mod-09-post-ex",
    number: "09",
    title: "Post-Exploitation",
    domain: "Post-Exploitation",
    summary:
      "System looting, SAM/NTDS credential extraction, SSH key discovery, Pass-the-Hash movement, and structured artifact collection.",
    learningObjectives: [
      "Extract and validate stored credentials without destabilizing target hosts",
      "Correlate host configuration files and network artifacts for lateral reuse",
    ],
  },
  {
    id: "mod-10-reporting",
    number: "10",
    title: "Reporting and Final Assessment",
    domain: "Reporting",
    summary:
      "Simulated multi-subnet engagement synthesis, executive summaries, reproducible PoC chains, CVSS v3.1 scoring, and remediation blueprints.",
    learningObjectives: [
      "Translate technical attack chains into business risk narratives and CVSS scores",
      "Deliver clear, prioritized patching and hardening recommendations",
    ],
  },
];

/**
 * Practical eCPPT rooms inventory.
 * Planned rooms are explicitly marked "Planned" and excluded from completed progress counts.
 */
export const ecpptRooms: ECPPTModuleRoomSeed[] = [
  {
    slug: "target-recon-and-osint",
    moduleId: "mod-01-recon",
    moduleNumber: "01",
    title: "Target Reconnaissance & Attack Surface Profiling",
    description:
      "Structured passive and active reconnaissance workflow covering DNS records, virtual host discovery, and public metadata extraction.",
    scenario:
      "Initial scoping phase against a simulated multi-domain external perimeter prior to active vulnerability probing.",
    learningObjectives: [
      "Map authoritative DNS records, zone transfer posture, and hidden subdomains",
      "Identify exposed web technology stacks and crawler exclusions",
    ],
    difficulty: "Foundational",
    environment: "Independent Practice Lab (Planned)",
    status: "Planned",
    toolsUsed: [],
    tasks: [
      {
        id: "t-01-1",
        title: "Perform DNS record and AXFR verification",
        description: "Inspect A, MX, TXT, and NS records and verify whether unauthorized zone transfers are permitted.",
        completed: false,
      },
      {
        id: "t-01-2",
        title: "Virtual host and hidden endpoint discovery",
        description: "Enumerate Host headers and server banners to map unlinked staging applications.",
        completed: false,
      },
    ],
    notes: [],
    evidence: [],
    remediation: [
      "Restrict DNS zone transfers (AXFR) strictly to authorized secondary nameservers with TSIG keys.",
      "Remove staging virtual hosts and internal diagnostic pages from external DNS resolution.",
    ],
    resources: [
      {
        label: "Knowledge Base: Reconnaissance and Enumeration",
        href: "/knowledge",
        category: "Methodology",
      },
    ],
    relatedNotes: [
      {
        label: "Host Discovery, Port Fingerprinting & Attack Surface Mapping",
        href: "/knowledge",
        type: "knowledge",
        note: "Covers DNS/vhost routing and banner analysis.",
      },
    ],
    relatedWriteups: [
      {
        label: "Web Fingerprinting & Enumeration CTF 1",
        href: "/writeups/ine-web-fingerprinting-and-enumeration",
        type: "writeup",
        note: "Demonstrates robots.txt, .env leaks, and DNS AXFR zone transfer.",
      },
    ],
  },
  {
    slug: "staged-network-enumeration",
    moduleId: "mod-02-scanning",
    moduleNumber: "02",
    title: "Staged Network Scanning & Protocol Enumeration",
    description:
      "Two-stage full TCP/UDP discovery followed by SMB, RPC, SNMP, and non-standard port service verification.",
    scenario:
      "Assessing a firewalled enterprise DMZ segment hosting mixed Linux and Windows network daemons.",
    learningObjectives: [
      "Distinguish filtered vs closed ports and test source-port firewall assumptions",
      "Enumerate anonymous SMB shares, SNMP MIB trees, and RPC endpoints",
    ],
    difficulty: "Foundational",
    environment: "Independent Practice Lab (Planned)",
    status: "Planned",
    toolsUsed: [],
    tasks: [
      {
        id: "t-02-1",
        title: "Execute full TCP range discovery and version fingerprinting",
        description: "Run staged port discovery to verify non-standard ports and exact daemon builds.",
        completed: false,
      },
      {
        id: "t-02-2",
        title: "Enumerate SMB, SNMP, and FTP service permissions",
        description: "Verify anonymous read/write access and extract configuration metadata.",
        completed: false,
      },
    ],
    notes: [],
    evidence: [],
    remediation: [
      "Disable anonymous null-session access on SMB and RSYNC daemons.",
      "Replace SNMP v1/v2c plaintext community strings with SNMPv3 authenticated encryption.",
    ],
    resources: [
      {
        label: "Knowledge Base: TCP/IP Handshake & Network Protocols",
        href: "/knowledge",
        category: "Reference",
      },
    ],
    relatedNotes: [
      {
        label: "TCP/IP Handshake, Subnetting & Network Protocols",
        href: "/knowledge",
        type: "knowledge",
        note: "Socket state analysis and cleartext service auditing.",
      },
    ],
    relatedWriteups: [
      {
        label: "Network Based Attacks CTF 1",
        href: "/writeups/ine-network-based-attacks-ctf-1",
        type: "writeup",
        note: "Source port 53 filter bypass, SNMP enumeration, and SMB auditing.",
      },
    ],
  },
  {
    slug: "web-app-exploitation-lab",
    moduleId: "mod-03-web-app",
    moduleNumber: "03",
    title: "Manual Web Application Exploitation & Chaining",
    description:
      "Intercepting authenticated workflows, testing SQL injection, Local File Inclusion, SSTI, and unrestricted file uploads.",
    scenario:
      "Manual assessment of a multi-role web application exposing legacy file viewers and administrative upload handlers.",
    learningObjectives: [
      "Validate access control boundaries across user and admin sessions",
      "Chain file disclosure or upload vulnerabilities into controlled command execution",
    ],
    difficulty: "Intermediate",
    environment: "Independent Practice Lab (Planned)",
    status: "Planned",
    toolsUsed: [],
    tasks: [
      {
        id: "t-03-1",
        title: "Audit input parameters for SQLi and LFI flaws",
        description: "Test query parameters and file handlers manually via intercepting proxy.",
        completed: false,
      },
      {
        id: "t-03-2",
        title: "Verify upload filters and server-side template evaluation",
        description: "Inspect extension/MIME checks and test restricted execution paths.",
        completed: false,
      },
    ],
    notes: [],
    evidence: [],
    remediation: [
      "Enforce parameterized queries across all database interactions.",
      "Store user uploads outside executable document roots and disable script execution handlers.",
    ],
    resources: [
      {
        label: "INE eWPT Practice Workspace",
        href: "/projects/ine-ewpt",
        category: "Documentation",
      },
    ],
    relatedNotes: [
      {
        label: "OWASP Top 10, Injection Vectors & Access Control Testing",
        href: "/knowledge",
        type: "knowledge",
        note: "SSTI, IDOR, file upload bypass, and OS command injection methodology.",
      },
      {
        label: "SQLi Vulnerability Mechanisms & Extraction Techniques",
        href: "/knowledge",
        type: "knowledge",
        note: "Boolean, UNION, and error-based SQL injection extraction patterns.",
      },
    ],
    relatedWriteups: [
      {
        label: "Web Application Penetration Testing CTF 1",
        href: "/writeups/ine-web-application-penetration-testing-ctf-1",
        type: "writeup",
        note: "LFI path traversal, directory fuzzing, and SQLi auth bypass.",
      },
      {
        label: "eCPPT Web Application Penetration Testing CTF 1",
        href: "/writeups/ine-ecppt-web-app-pentesting-ctf-1",
        type: "writeup",
        note: "robots.txt, sitemap.xml, arbitrary file read (/view_file), and Gobuster enumeration.",
      },
    ],
  },
  {
    slug: "service-exploit-validation",
    moduleId: "mod-04-vuln-exploit",
    moduleNumber: "04",
    title: "Service Vulnerability Validation & PoC Adaptation",
    description:
      "Correlating discovered service versions against CVEs, auditing public exploits prior to execution, and stabilizing shells.",
    scenario:
      "Target hosts expose outdated network services requiring manual exploit parameter adjustment and safe payload delivery.",
    learningObjectives: [
      "Verify service exploitability without relying blindly on automated frameworks",
      "Inspect and modify proof-of-concept scripts for reliable reverse/bind shell callbacks",
    ],
    difficulty: "Intermediate",
    environment: "Independent Practice Lab (Planned)",
    status: "Planned",
    toolsUsed: [],
    tasks: [
      {
        id: "t-04-1",
        title: "Correlate service banners with verified CVEs",
        description: "Cross-check discovered software versions against Exploit-DB and vendor advisories.",
        completed: false,
      },
      {
        id: "t-04-2",
        title: "Adapt payload configuration and verify foothold",
        description: "Configure callback IP/port bindings and upgrade raw shells to full PTY.",
        completed: false,
      },
    ],
    notes: [],
    evidence: [],
    remediation: [
      "Establish patch management SLAs for internet-facing network daemons.",
      "Disable unused modules such as mod_copy in ProFTPD or unauthenticated CGI handlers.",
    ],
    resources: [
      {
        label: "INE eJPT Exploitation Write-ups",
        href: "/projects/ine-ejpt",
        category: "Documentation",
      },
    ],
    relatedNotes: [
      {
        label: "Host Discovery, Port Fingerprinting & Attack Surface Mapping",
        href: "/knowledge",
        type: "knowledge",
      },
    ],
    relatedWriteups: [
      {
        label: "Exploitation CTF 3",
        href: "/writeups/ine-exploitation-ctf-3",
        type: "writeup",
        note: "ProFTPD 1.3.5 mod_copy RCE (CVE-2015-3306) and Samba webshell exploitation.",
      },
    ],
  },
  {
    slug: "linux-privilege-escalation",
    moduleId: "mod-05-linux-privesc",
    moduleNumber: "05",
    title: "Linux Privilege Escalation Auditing",
    description:
      "Systematic local Linux auditing covering SUID/SGID binaries, sudo misconfigurations, cron jobs, Linux capabilities, and PATH hijacking.",
    scenario:
      "Authenticated unprivileged shell on an Ubuntu/Debian server requiring structured local enumeration to attain root.",
    learningObjectives: [
      "Audit SUID/SGID binaries and capability flags against GTFOBins techniques",
      "Identify writable cron scripts, sudo NOPASSWD wildcards, and relative PATH calls",
    ],
    difficulty: "Intermediate",
    environment: "Independent Practice Lab (Planned)",
    status: "Planned",
    toolsUsed: [],
    tasks: [
      {
        id: "t-05-1",
        title: "Audit sudo rules, SUID binaries, and POSIX capabilities",
        description: "Inspect sudo -l, find -perm -4000, and getcap outputs systematically.",
        completed: false,
      },
      {
        id: "t-05-2",
        title: "Inspect scheduled tasks, file permissions, and PATH resolution",
        description: "Review /etc/crontab, /etc/cron.d, systemd timers, and sensitive file ACLs.",
        completed: false,
      },
    ],
    notes: [],
    evidence: [],
    remediation: [
      "Remove unnecessary SUID bits from general-purpose utilities such as find, vim, and python.",
      "Restrict root cron scripts to root:root ownership with 0700 permissions and absolute binary paths.",
    ],
    resources: [
      {
        label: "GTFOBins Unix Binary Reference",
        href: "https://gtfobins.github.io/",
        category: "Reference",
      },
    ],
    relatedNotes: [
      {
        label: "Linux Architecture, Permissions & Filesystem Internals",
        href: "/knowledge",
        type: "knowledge",
        note: "SUID (4000), SGID (2000), procfs triage, and cron enumeration.",
      },
      {
        label: "Local Privilege Escalation (LPE) in Linux & Windows",
        href: "/knowledge",
        type: "knowledge",
        note: "SUID/SGID, sudo misconfigurations, cron jobs, Linux capabilities, and PATH hijacking.",
      },
    ],
    relatedWriteups: [
      {
        label: "System/Host Based Attacks CTF 2",
        href: "/writeups/ine-system-host-based-attacks-ctf-2",
        type: "writeup",
        note: "SUID binary relative PATH hijacking to root.",
      },
      {
        label: "Post-Exploitation CTF 1",
        href: "/writeups/ine-post-exploitation-ctf-1",
        type: "writeup",
        note: "Linux local recon and world-writable /etc/shadow exploitation.",
      },
      {
        label: "Level 26: Scheduled Task PrivEsc",
        href: "/writeups/level-26-scheduled-task-privesc",
        type: "writeup",
        note: "World-writable root cron script injection.",
      },
    ],
    markdownFile: "linux-privilege-escalation.md",
  },
  {
    slug: "windows-privilege-escalation",
    moduleId: "mod-06-windows-privesc",
    moduleNumber: "06",
    title: "Windows Privilege Escalation & Token Abuse",
    description:
      "Auditing Windows service permissions, unquoted service paths, SeImpersonatePrivilege tokens, and SAM/registry credential stores.",
    scenario:
      "Low-privilege Windows service or local account foothold requiring enumeration toward NT AUTHORITY\\SYSTEM.",
    learningObjectives: [
      "Audit whoami /priv, service binary ACLs, and unquoted executable paths",
      "Understand token impersonation conditions and credential protection boundaries",
    ],
    difficulty: "Intermediate",
    environment: "Independent Practice Lab (Planned)",
    status: "Planned",
    toolsUsed: [],
    tasks: [
      {
        id: "t-06-1",
        title: "Enumerate token privileges and Windows service ACLs",
        description: "Check SeImpersonatePrivilege, unquoted paths, and modifiable service binaries.",
        completed: false,
      },
      {
        id: "t-06-2",
        title: "Verify escalation vector cleanly and document remediation",
        description: "Test controlled privilege elevation and prescribe least-privilege service hardening.",
        completed: false,
      },
    ],
    notes: [],
    evidence: [],
    remediation: [
      "Quote all Windows service binary paths containing spaces and enforce strict NTFS ACLs.",
      "Follow the Principle of Least Privilege for service accounts to avoid unnecessary impersonation rights.",
    ],
    resources: [
      {
        label: "Knowledge Base: Local Privilege Escalation",
        href: "/knowledge",
        category: "Methodology",
      },
    ],
    relatedNotes: [
      {
        label: "Local Privilege Escalation (LPE) in Linux & Windows",
        href: "/knowledge",
        type: "knowledge",
        note: "Windows token impersonation (SeImpersonatePrivilege) and service paths.",
      },
    ],
    relatedWriteups: [
      {
        label: "Post-Exploitation CTF 2",
        href: "/writeups/ine-post-exploitation-ctf-2",
        type: "writeup",
        note: "SAM hash cracking and SeImpersonatePrivilege exploitation via PrintSpoofer64.",
      },
      {
        label: "The Metasploit Framework CTF 1",
        href: "/writeups/ine-the-metasploit-framework-ctf-1",
        type: "writeup",
        note: "MSSQL token auditing and named pipe impersonation to SYSTEM.",
      },
    ],
  },
  {
    slug: "active-directory-enumeration",
    moduleId: "mod-07-active-directory",
    moduleNumber: "07",
    title: "Active Directory Enumeration & Kerberos Attacks",
    description:
      "Domain user discovery, Kerberos pre-authentication auditing (AS-REP Roasting), SPN Kerberoasting, and BloodHound ACL path analysis.",
    scenario:
      "Internal domain workstation context targeting misconfigured Active Directory service accounts and replication permissions.",
    learningObjectives: [
      "Enumerate valid domain principals without triggering account lockouts",
      "Analyze Kerberos TGT/TGS ticket mechanics and BloodHound delegation graphs",
    ],
    difficulty: "Advanced",
    environment: "Independent Practice Lab (Planned)",
    status: "Planned",
    toolsUsed: [],
    tasks: [
      {
        id: "t-07-1",
        title: "Enumerate domain users and Kerberos pre-authentication settings",
        description: "Identify accounts with DONT_REQ_PREAUTH or exposed Service Principal Names.",
        completed: false,
      },
      {
        id: "t-07-2",
        title: "Map BloodHound ACLs and replication rights toward Domain Admin",
        description: "Analyze GenericAll, WriteDACL, and DS-Replication-Get-Changes permissions.",
        completed: false,
      },
    ],
    notes: [],
    evidence: [],
    remediation: [
      "Audit and enforce Kerberos pre-authentication across all domain user and service objects.",
      "Restrict DCSync replication privileges exclusively to Domain Controllers and rotate gMSA accounts.",
    ],
    resources: [
      {
        label: "Knowledge Base: Active Directory Attacks",
        href: "/knowledge",
        category: "Methodology",
      },
    ],
    relatedNotes: [
      {
        label: "Enterprise Identity, Kerberos Authentication & Domain Attacks",
        href: "/knowledge",
        type: "knowledge",
        note: "Kerberos AS-REP Roasting, BloodHound pathfinding, and DCSync.",
      },
    ],
    relatedWriteups: [
      {
        label: "Attacktive Directory Walkthrough",
        href: "/writeups/attacktivedirectory",
        type: "writeup",
        note: "Kerbrute enumeration, AS-REP Roasting, SMB backup recovery, and DRSUAPI DCSync.",
      },
    ],
  },
  {
    slug: "pivoting-and-lateral-movement",
    moduleId: "mod-08-pivoting",
    moduleNumber: "08",
    title: "Network Pivoting & Internal Subnet Tunneling",
    description:
      "Establishing SOCKS proxies, SSH dynamic tunnels, and port forwarding across dual-homed bastion hosts into isolated internal subnets.",
    scenario:
      "Compromised perimeter server bridged to an internal corporate subnet unreachable directly from the attacker machine.",
    learningObjectives: [
      "Inspect routing tables and multi-homed interfaces from a compromised host",
      "Configure SSH dynamic SOCKS tunnels (-D) and Proxychains for internal scanning",
    ],
    difficulty: "Intermediate",
    environment: "Independent Practice Lab (Planned)",
    status: "Planned",
    toolsUsed: [],
    tasks: [
      {
        id: "t-08-1",
        title: "Discover internal interfaces and neighbor ARP/routing tables",
        description: "Run ip addr, ip route, and ss checks to locate secondary subnets.",
        completed: false,
      },
      {
        id: "t-08-2",
        title: "Establish SOCKS tunnel and enumerate isolated targets",
        description: "Route Nmap, smbclient, and HTTP clients cleanly through SOCKS4/5 tunnel.",
        completed: false,
      },
    ],
    notes: [],
    evidence: [],
    remediation: [
      "Enforce strict internal egress/ingress firewall segmentation between DMZ and backend subnets.",
      "Disable unnecessary SSH TCP forwarding (AllowTcpForwarding no) on bastion servers.",
    ],
    resources: [
      {
        label: "Knowledge Base: Networking Fundamentals",
        href: "/knowledge",
        category: "Reference",
      },
    ],
    relatedNotes: [
      {
        label: "TCP/IP Handshake, Subnetting & Network Protocols",
        href: "/knowledge",
        type: "knowledge",
      },
    ],
    relatedWriteups: [
      {
        label: "Network Based Attacks CTF 1",
        href: "/writeups/ine-network-based-attacks-ctf-1",
        type: "writeup",
        note: "SSH dynamic SOCKS pivoting (-D 1080) with Proxychains against internal SMB target.",
      },
      {
        label: "PowerShell for Penetration Testers CTF 1",
        href: "/writeups/ine-powershell-for-pentesters-ctf-1",
        type: "writeup",
        note: "Evil-WinRM, Metasploit Web Delivery Meterpreter, SOCKS5/Proxychains pivot, and IIS ASPX web shell.",
      },
      {
        label: "eCPPT Client-Side Attacks CTF 1",
        href: "/writeups/ine-ecppt-client-side-attacks-ctf-1",
        type: "writeup",
        note: "HTA phishing, Metasploit route/portfwd pivoting, Rejetto HFS CVE-2024-23692, and PrintSpooler SYSTEM.",
      },
    ],
  },
  {
    slug: "post-exploitation-credential-reuse",
    moduleId: "mod-09-post-ex",
    moduleNumber: "09",
    title: "Post-Exploitation & Credential Harvesting",
    description:
      "Recovering local secrets, SAM/NTDS hashes, SSH keys, and configuration files for controlled lateral validation.",
    scenario:
      "Elevated host access requiring methodical artifact collection without disrupting target stability.",
    learningObjectives: [
      "Locate plaintext credentials, backup archives, and SSH private keys safely",
      "Validate recovered NTLM hashes via Pass-the-Hash across authorized target systems",
    ],
    difficulty: "Intermediate",
    environment: "Independent Practice Lab (Planned)",
    status: "Planned",
    toolsUsed: [],
    tasks: [
      {
        id: "t-09-1",
        title: "Enumerate configuration files, bash history, and user shares",
        description: "Search authorized host paths cleanly for service credentials and SSH keys.",
        completed: false,
      },
      {
        id: "t-09-2",
        title: "Test credential reuse and Pass-the-Hash movement",
        description: "Validate lateral authentication paths across adjacent hosts.",
        completed: false,
      },
    ],
    notes: [],
    evidence: [],
    remediation: [
      "Eliminate shared administrative passwords and restrict NTLM authentication where Kerberos is supported.",
      "Enforce credential vaulting and encrypt sensitive backup files with unique passphrases.",
    ],
    resources: [
      {
        label: "TryHackMe Track Walkthroughs",
        href: "/projects/tryhackme",
        category: "Documentation",
      },
    ],
    relatedNotes: [
      {
        label: "Enterprise Identity, Kerberos Authentication & Domain Attacks",
        href: "/knowledge",
        type: "knowledge",
      },
    ],
    relatedWriteups: [
      {
        label: "Exploitation CTF 2",
        href: "/writeups/ine-exploitation-ctf-2",
        type: "writeup",
        note: "NTLM hash spraying and smbclient Pass-the-Hash lateral movement.",
      },
    ],
  },
  {
    slug: "engagement-reporting-assessment",
    moduleId: "mod-10-reporting",
    moduleNumber: "10",
    title: "Penetration Test Reporting & Remediation Synthesis",
    description:
      "Structuring complete multi-host assessment findings with executive risk summaries, MITRE ATT&CK chains, CVSS v3.1 scoring, and engineering fixes.",
    scenario:
      "Final synthesis phase translating multi-stage technical compromises into a client-ready penetration test report.",
    learningObjectives: [
      "Calculate accurate CVSS v3.1 base metrics and vector strings per finding",
      "Provide reproducible proof-of-concept steps paired with code/config-level remediations",
    ],
    difficulty: "Advanced",
    environment: "Reporting Deliverable (Planned)",
    status: "Planned",
    toolsUsed: [],
    tasks: [
      {
        id: "t-10-1",
        title: "Score findings using CVSS v3.1 and map MITRE ATT&CK techniques",
        description: "Quantify technical impact cleanly without inflating severity ratings.",
        completed: false,
      },
      {
        id: "t-10-2",
        title: "Author remediation steps for each exploitation chain",
        description: "Pair every root cause with exact configuration or code changes.",
        completed: false,
      },
    ],
    notes: [],
    evidence: [],
    remediation: [
      "Prioritize remediation sequentially starting with external unauthenticated RCE and Active Directory replication flaws.",
    ],
    resources: [
      {
        label: "Knowledge Base: Threat Modeling & Reporting",
        href: "/knowledge",
        category: "Methodology",
      },
    ],
    relatedNotes: [
      {
        label: "Threat Modeling, CVSS v3.1 Scoring & Defensive Remediation",
        href: "/knowledge",
        type: "knowledge",
        note: "CVSS v3.1 scoring, MITRE ATT&CK mapping, and dual-audience reporting.",
      },
    ],
    relatedWriteups: [
      {
        label: "Attacktive Directory Walkthrough",
        href: "/writeups/attacktivedirectory",
        type: "writeup",
        note: "Full CVSS v3.1 matrix, MITRE mapping, and enterprise hardening blueprint.",
      },
    ],
  },
];

// Keep public exported type alias clear
export type ECPPTModuleRoomSeed = ECPPTRoom;

/**
 * Computes module status dynamically from its assigned rooms.
 * Modules without completed or active rooms stay "Planned".
 */
export function getModuleStatus(moduleId: string, rooms: ECPPTRoom[] = ecpptRooms): ECPPTStatus {
  const moduleRooms = rooms.filter((r) => r.moduleId === moduleId);
  if (moduleRooms.length === 0) return "Planned";

  const hasCompleted = moduleRooms.every((r) => r.status === "Completed");
  if (hasCompleted) return "Completed";

  const hasActivity = moduleRooms.some(
    (r) => r.status === "Completed" || r.status === "In Progress"
  );
  if (hasActivity) return "In Progress";

  return "Planned";
}

export function getRoomsByModule(moduleId: string, rooms: ECPPTRoom[] = ecpptRooms): ECPPTRoom[] {
  return rooms.filter((r) => r.moduleId === moduleId);
}

export function getECPPTRoomBySlug(slug: string, rooms: ECPPTRoom[] = ecpptRooms): ECPPTRoom | undefined {
  return rooms.find((r) => r.slug === slug);
}

/**
 * Computes real progress strictly from verified room statuses.
 * Planned rooms are never counted as completed.
 */
export function getECPPTStats(
  modules: ECPPTModule[] = ecpptModules,
  rooms: ECPPTRoom[] = ecpptRooms
) {
  const totalModules = modules.length;
  const completedModules = modules.filter((m) => getModuleStatus(m.id, rooms) === "Completed").length;
  const inProgressModules = modules.filter((m) => getModuleStatus(m.id, rooms) === "In Progress").length;
  const plannedModules = modules.filter((m) => getModuleStatus(m.id, rooms) === "Planned").length;

  const totalRooms = rooms.length;
  const completedRooms = rooms.filter((r) => r.status === "Completed").length;
  const inProgressRooms = rooms.filter((r) => r.status === "In Progress").length;
  const plannedRooms = rooms.filter((r) => r.status === "Planned").length;

  const completionPercentage =
    totalRooms > 0 ? Math.round((completedRooms / totalRooms) * 100) : 0;

  return {
    totalModules,
    completedModules,
    inProgressModules,
    plannedModules,
    totalRooms,
    completedRooms,
    inProgressRooms,
    plannedRooms,
    completionPercentage,
  };
}

/**
 * Returns rooms that have real completion or update timestamps.
 */
export function getRecentlyUpdatedECPPTRooms(rooms: ECPPTRoom[] = ecpptRooms): ECPPTRoom[] {
  return rooms
    .filter((r) => Boolean(r.completedAt || r.updatedAt))
    .sort((a, b) => (b.completedAt || b.updatedAt || "").localeCompare(a.completedAt || a.updatedAt || ""));
}

/**
 * Returns only tools actually logged inside Active/Completed rooms.
 */
export function getECPPTToolsUsed(rooms: ECPPTRoom[] = ecpptRooms): string[] {
  const active = rooms.filter((r) => r.status === "Completed" || r.status === "In Progress");
  const tools = new Set<string>();
  active.forEach((r) => r.toolsUsed.forEach((t) => tools.add(t)));
  return Array.from(tools);
}

export interface ECPPTPowerShellTopic {
  title: string;
  detail: string;
}

export interface ECPPTPowerShellWalkthrough {
  title: string;
  targets: string;
  summary: string;
  tools: string[];
  portfolioHref: string;
  githubFileUrl: string;
  githubFolderUrl: string;
}

export const ecpptPowerShellSection: {
  title: string;
  subtitle: string;
  description: string;
  githubFolderUrl: string;
  topics: ECPPTPowerShellTopic[];
  walkthroughs: ECPPTPowerShellWalkthrough[];
} = {
  title: "PowerShell for Pentesters",
  subtitle: "eCPPT Learning Material · GitHub: eCPPT/powershell for pentester",
  description:
    "Hands-on Windows enumeration, WinRM remote PowerShell access, Metasploit Web Delivery stagers, SOCKS5/Proxychains pivoting, and IIS ASPX web shell methodology documented from the INE Skill Check lab.",
  githubFolderUrl:
    "https://github.com/root-amar/INE/tree/main/eCPPT/powershell%20for%20pentester",
  topics: [
    {
      title: "SMB Enumeration & Credential Discovery",
      detail:
        "Full TCP port scanning with Nmap, anonymous SMB login via auxiliary/scanner/smb/smb_login, and inspecting exposed PowerShell service scripts (start-service.ps1).",
    },
    {
      title: "WinRM & Evil-WinRM Remote PowerShell",
      detail:
        "Validating WinRM authentication on TCP/5985 with CrackMapExec and establishing an interactive PowerShell session using Evil-WinRM.",
    },
    {
      title: "Metasploit Web Delivery & Meterpreter",
      detail:
        "Staging exploit/multi/script/web_delivery (target 2 PSH) over eth1 to execute an encoded PowerShell payload and establish a Meterpreter session.",
    },
    {
      title: "SOCKS5 Proxy & Proxychains Pivoting",
      detail:
        "Running auxiliary/server/socks_proxy, configuring /etc/proxychains4.conf and Firefox SOCKS5, and enumerating internal SMB shares (smbmap / smbclient) on web.prod.local.",
    },
    {
      title: "Writable IIS Web Root & ASPX Web Shell",
      detail:
        "Identifying READ, WRITE permissions on //web.prod.local/wwwroot, uploading cmdasp.aspx, and executing commands over HTTP through the SOCKS5 pivot.",
    },
  ],
  walkthroughs: [
    {
      title: "PowerShell for Penetration Testers — CTF 1",
      targets: "server.prod.local · web.prod.local",
      summary:
        "Four-task sequential lab covering anonymous SMB access on server.prod.local, credential extraction from start-service.ps1, Evil-WinRM access, Meterpreter SOCKS5 pivoting, and IIS RCE via cmdasp.aspx on web.prod.local.",
      tools: [
        "Nmap",
        "Metasploit",
        "CrackMapExec",
        "Evil-WinRM",
        "Proxychains",
        "SMBMap",
        "smbclient",
      ],
      portfolioHref: "/writeups/ine-powershell-for-pentesters-ctf-1",
      githubFileUrl:
        "https://github.com/root-amar/INE/blob/main/eCPPT/powershell%20for%20pentester/README.md",
      githubFolderUrl:
        "https://github.com/root-amar/INE/tree/main/eCPPT/powershell%20for%20pentester",
    },
  ],
};
