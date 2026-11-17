export interface EWPTLab {
  id: string;
  title: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Advanced";
  status: "Completed" | "In Progress" | "Pending";
  completionDate?: string;
  toolsUsed: string[];
  writeupRoute?: string;
  evidenceImages?: string[];
  shortDescription: string;
  objective?: string;
  reconnaissance?: string;
  enumeration?: string;
  vulnerabilityIdentification?: string;
  exploitationMethodology?: string;
  findings?: string;
  remediation?: string;
  keyTakeaways?: string[];
}

export interface EWPTLearningObjective {
  id: string;
  title: string;
  description: string;
  categoryKeys: string[];
}

export const ewptProjectMeta = {
  title: "INE – eWPT Labs",
  subtitle: "Web Application Penetration Testing",
  platform: "INE",
  certificationTrack: "eWPT – eLearnSecurity Web Application Penetration Tester",
  description:
    "A practical web application security testing workspace documenting hands-on labs, vulnerability analysis, exploitation techniques and web penetration testing methodologies through the INE learning platform.",
  sourceRepo: "https://github.com/root-amar/INE",
};

/**
 * Standard curriculum objectives for eWPT (Web Application Penetration Tester).
 * Status (completed vs pending) is computed dynamically based on documented labs.
 */
export const ewptLearningObjectives: EWPTLearningObjective[] = [
  {
    id: "obj-recon",
    title: "Web application reconnaissance",
    description: "Active and passive discovery of exposed endpoints, subdomains, directory architectures, and crawler exclusion policies.",
    categoryKeys: ["recon", "reconnaissance", "information gathering", "discovery"],
  },
  {
    id: "obj-http",
    title: "HTTP request and response analysis",
    description: "Inspecting HTTP headers, status codes, non-standard HTTP methods (OPTIONS, DELETE, PUT), and web proxy interception.",
    categoryKeys: ["http", "headers", "api", "proxy"],
  },
  {
    id: "obj-auth",
    title: "Authentication and session management",
    description: "Auditing session tokens, cookie security attributes, credential storage, password policies, and brute-force defenses.",
    categoryKeys: ["auth", "authentication", "session", "credentials"],
  },
  {
    id: "obj-sqli",
    title: "SQL Injection",
    description: "Identifying and weaponizing boolean-based, error-based, time-based, and union-based SQL injection flaws across relational databases.",
    categoryKeys: ["sql", "sqli", "injection", "database"],
  },
  {
    id: "obj-xss",
    title: "Cross-Site Scripting (XSS)",
    description: "Discovering and verifying Reflected, Stored, and DOM-based Cross-Site Scripting vulnerabilities and filter bypasses.",
    categoryKeys: ["xss", "cross-site scripting", "client-side"],
  },
  {
    id: "obj-lfi",
    title: "File inclusion vulnerabilities",
    description: "Testing for Local File Inclusion (LFI), Remote File Inclusion (RFI), and directory traversal paths to retrieve confidential system files.",
    categoryKeys: ["lfi", "rfi", "file inclusion", "path traversal"],
  },
  {
    id: "obj-upload",
    title: "File upload vulnerabilities",
    description: "Bypassing MIME type checks, extension blacklists, and server-side filters to upload and execute arbitrary web shells.",
    categoryKeys: ["file upload", "upload", "webshell"],
  },
  {
    id: "obj-access",
    title: "Access control vulnerabilities",
    description: "Evaluating Insecure Direct Object References (IDOR), horizontal/vertical privilege escalation, and unauthenticated administrative routes.",
    categoryKeys: ["access control", "idor", "privilege escalation", "authorization"],
  },
  {
    id: "obj-serverside",
    title: "Server-side vulnerabilities",
    description: "Auditing Server-Side Request Forgery (SSRF), Server-Side Template Injection (SSTI), and command injection vectors.",
    categoryKeys: ["ssti", "ssrf", "command injection", "server-side"],
  },
  {
    id: "obj-exploit",
    title: "Web application exploitation",
    description: "Chaining reconnaissance, session abuse, and injection vulnerabilities into demonstrable proof-of-concept exploitation chains.",
    categoryKeys: ["exploitation", "web penetration testing"],
  },
  {
    id: "obj-validation",
    title: "Vulnerability validation",
    description: "Rigorous proof-of-concept verification to confirm exploitability while eliminating false positives.",
    categoryKeys: ["validation", "verification", "poc"],
  },
  {
    id: "obj-remediation",
    title: "Security reporting and remediation",
    description: "Providing context-aware code-level fixes, input parameterization, framework hardening, and CVSS v3.1 risk assessments.",
    categoryKeys: ["remediation", "hardening", "defense"],
  },
];

/**
 * Standard tooling catalog available during eWPT web penetration testing.
 * A tool is only marked as used when explicitly logged in a completed lab.
 */
export const ewptToolCatalog = [
  "Burp Suite",
  "Nmap",
  "Gobuster",
  "ffuf",
  "SQLmap",
  "cURL",
  "Browser Developer Tools",
  "Python",
] as const;

/**
 * Active eWPT Lab Inventory.
 *
 * Initialized to an empty array to maintain 100% authentic, non-fabricated statistics.
 * As labs are completed in the INE eWPT track, add them to this array to dynamically
 * update lab counts, tools used, learning objectives, and practical write-ups.
 *
 * Example structure:
 * {
 *   id: "ewpt-intro-sec-testing-ctf-1",
 *   title: "Introduction to Web Application Security Testing CTF 1",
 *   category: "Web Application Reconnaissance",
 *   difficulty: "Medium",
 *   status: "Completed",
 *   completionDate: "2026-11-05",
 *   toolsUsed: ["cURL", "Gobuster", "Burp Suite", "Browser Developer Tools"],
 *   writeupRoute: "/writeups/ine-introduction-to-web-application-security-testing",
 *   evidenceImages: ["/images/projects/ine-ewpt.png"],
 *   shortDescription: "Active reconnaissance, crawler directive inspection, backup file leakage, API verb auditing, and SQLite injection.",
 *   objective: "Audit SecureBlog v2.3.1-beta for information leakage, insecure HTTP methods, and SQL injection flaws.",
 *   findings: "Discovered robots.txt leaks, open backup directory with plaintext credentials, X-Admin-Flag header, DELETE verb on /api/data, and SQLite injection.",
 *   remediation: "Disable Apache directory indexing, strip debug headers, restrict HTTP methods, and use PDO prepared statements.",
 *   keyTakeaways: ["Always inspect response headers in Burp Repeater", "Test non-standard HTTP methods on APIs", "Use parameterized queries"]
 * }
 */
export const ewptLabs: EWPTLab[] = [
  {
    id: "ewpt-intro-sec-testing-ctf-1",
    title: "Introduction to Web Application Security Testing CTF 1",
    category: "Web Application Pentesting Foundations",
    difficulty: "Easy",
    status: "Completed",
    completionDate: "2026-11-05",
    toolsUsed: ["cURL", "Gobuster", "Burp Suite", "Browser Developer Tools"],
    writeupRoute: "/writeups/ine-introduction-to-web-application-security-testing",
    evidenceImages: ["/images/walkthroughs/ine-introduction-to-web-application-security-testing/Screenshot 2026-11-05 115357.png"],
    shortDescription: "Active web reconnaissance, crawler directive inspection, backup file leakage, HTTP response header analysis, REST API verb auditing, and SQLite injection.",
    objective: "Perform structured web application security testing against SecureBlog v2.3.1-beta at target.ine.local, discover unlinked endpoints and backup credentials, audit HTTP methods, and exploit SQLite injection to capture all 5 flags.",
    reconnaissance: "Queried /robots.txt discovering disallowed paths (/admin/, /secret-docs/, /api/internal/); retrieved hidden file /secret-docs/.flag1.txt (FLAG1); ran Gobuster fuzzing uncovering /backup/ directory.",
    enumeration: "Inspected Apache directory listing on /backup/; downloaded app-config.bak containing plaintext administrator credentials (admin:s3cur3_p@ss!) and FLAG2; authenticated to /admin/dashboard.php.",
    vulnerabilityIdentification: "Identified information disclosure in robots.txt and directory indexing (CWE-200 / CWE-548), sensitive credential exposure in backup files (CWE-522), custom response header flag leaks (CWE-200), unrestricted HTTP method processing on /api/data (CWE-650), and unsanitized SQLite queries in search.php (CWE-89).",
    exploitationMethodology: "Intercepted authenticated admin sessions in Burp Suite Repeater to extract the custom X-Admin-Flag header (FLAG3); audited HTTP methods with OPTIONS on /api/data and dispatched a DELETE request via curl to extract FLAG4; injected boolean tautology payload (' OR '1'='1' -- ) in /admin/search.php to dump restricted database records and retrieve FLAG5.",
    findings: "Captured all 5 challenge flags through systematic reconnaissance, configuration analysis, header inspection, API testing, and SQL injection.",
    remediation: "Disable directory indexing globally (Options -Indexes), block public access to .bak files, purge debug headers, restrict accepted HTTP verbs, and implement parameterized prepared statements for database queries.",
    keyTakeaways: [
      "Always inspect robots.txt and hidden dotfiles for sensitive references",
      "Backup files (.bak) left in web roots often leak credentials",
      "Burp Suite Repeater is essential for discovering custom server response headers",
      "Test non-standard HTTP methods like DELETE and PUT against API endpoints",
      "Use parameterized prepared statements to eliminate SQL injection vulnerabilities",
    ],
  },
  {
    id: "ewpt-web-fingerprinting-and-enumeration",
    title: "Web Fingerprinting & Enumeration CTF 1",
    category: "Web Application Penetration Testing",
    difficulty: "Medium",
    status: "Completed",
    completionDate: "2026-11-05",
    toolsUsed: ["cURL", "Nikto", "HTTrack", "Browser Developer Tools", "Python", "Nmap"],
    writeupRoute: "/writeups/ine-web-fingerprinting-and-enumeration",
    evidenceImages: ["/images/projects/ine-ewpt.png"],
    shortDescription: "Comprehensive web footprinting, crawler directive inspection, phpinfo() token recovery, unlinked staff backup discovery, HTTrack client-side asset analysis, .env credential leakage, and unrestricted DNS zone transfer.",
    objective: "Audit NovaCMS v2.8.4 at target.ine.local, discover unlinked assets and credentials across robots.txt, phpinfo.php, and /staff/, exploit .env leakage, bypass login with default admin credentials, and execute full DNS AXFR zone transfer to capture all 8 flags.",
    reconnaissance: "Inspected /robots.txt and /sitemap.xml to extract build reference FLAG1; performed automated vulnerability scanning with Nikto discovering phpinfo.php, open directory indexing on /staff/, and exposed production .env files.",
    enumeration: "Extracted server provisioning tokens from phpinfo.php (FLAG2), dumped /staff/notes.txt (FLAG3) and /staff/credentials.bak, mirrored JavaScript assets with HTTrack to grep for build tokens (FLAG4), and verified DNS nameserver records with dig.",
    vulnerabilityIdentification: "Identified information disclosure via robots.txt/sitemap, exposed diagnostics stubs (phpinfo.php), sensitive backup exposure (credentials.bak), hardcoded developer credentials in .env, factory-default administrative credentials (admin:admin), and misconfigured BIND DNS zone transfers.",
    exploitationMethodology: "Replayed recovered staff credentials (sarah:N0v@T3ch2025) to access user dashboard (FLAG5); harvested temporary developer credentials (mike:m1k3_dev_2024) from .env to access developer dashboard (FLAG6); authenticated using factory-default admin credentials (admin:admin) to access administrative dashboard (FLAG7); executed full DNS AXFR zone transfer against 192.52.8.3:53 to extract hidden TXT records (FLAG8).",
    findings: "Captured all 8 challenge flags across web reconnaissance, sensitive file disclosure, authentication bypass, and DNS zone transfer vectors.",
    remediation: "Disable Apache directory indexing (Options -Indexes), block access to sensitive extensions (.env, .bak), purge diagnostic scripts (phpinfo.php) from production, enforce mandatory administrative password changes on deployment, and restrict DNS zone transfers (allow-transfer) using TSIG authentication.",
    keyTakeaways: [
      "Always inspect robots.txt and sitemap.xml for unlinked assets and developer build comments",
      "Offline web mirroring with HTTrack enables fast recursive grepping of minified JS for embedded secrets",
      "Production .env files and .bak backups are high-severity initial compromise vectors",
      "Verify DNS nameservers for unauthenticated AXFR zone transfers that leak internal subnet architecture",
    ],
  },
];

/**
 * Calculate dynamic eWPT statistics strictly from eWPT data (never mixed with eJPT).
 */
export function getEWPTStats(labs: EWPTLab[] = ewptLabs) {
  const total = labs.length;
  const completed = labs.filter((l) => l.status === "Completed").length;
  const inProgress = labs.filter((l) => l.status === "In Progress").length;
  const pending = labs.filter((l) => l.status === "Pending").length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    total,
    completed,
    inProgress,
    pending,
    percentage,
  };
}

/**
 * Returns the list of tools actually documented in completed or in-progress labs.
 * Tools are NEVER displayed as used unless explicitly documented.
 */
export function getEWPTToolsUsed(labs: EWPTLab[] = ewptLabs): string[] {
  const activeLabs = labs.filter((l) => l.status === "Completed" || l.status === "In Progress");
  const toolSet = new Set<string>();
  activeLabs.forEach((lab) => {
    lab.toolsUsed.forEach((tool) => toolSet.add(tool));
  });
  return Array.from(toolSet);
}

/**
 * Returns dynamic skills developed based strictly on completed lab work.
 */
export function getEWPTSkills(labs: EWPTLab[] = ewptLabs): string[] {
  const completedLabs = labs.filter((l) => l.status === "Completed");
  if (completedLabs.length === 0) return [];

  const skills = new Set<string>();
  completedLabs.forEach((lab) => {
    skills.add(lab.category);
    if (lab.toolsUsed.includes("Burp Suite")) skills.add("HTTP Interception & Proxy Analysis");
    if (lab.toolsUsed.includes("cURL")) skills.add("CLI HTTP Method Auditing");
    if (lab.toolsUsed.includes("Gobuster") || lab.toolsUsed.includes("ffuf"))
      skills.add("Automated Directory & Endpoint Fuzzing");
    if (lab.category.toLowerCase().includes("sql") || lab.shortDescription.toLowerCase().includes("sql"))
      skills.add("SQL Injection Vulnerability Exploitation");
  });

  return Array.from(skills);
}

/**
 * Checks if a learning objective has been covered by at least one completed lab.
 */
export function isObjectiveCompleted(
  objective: EWPTLearningObjective,
  labs: EWPTLab[] = ewptLabs
): boolean {
  const completedLabs = labs.filter((l) => l.status === "Completed");
  return completedLabs.some((lab) => {
    const textToMatch = `${lab.title} ${lab.category} ${lab.shortDescription}`.toLowerCase();
    return objective.categoryKeys.some((key) => textToMatch.includes(key.toLowerCase()));
  });
}

