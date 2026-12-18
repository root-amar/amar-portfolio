import fs from 'fs';
import path from 'path';

const walkRoots = [
  { platform: 'INE', repoName: 'INE', repoUrl: 'https://github.com/root-amar/INE', dir: 'C:/kali_shared/Ethical Hacking/INE' },
  { platform: 'Pentest Garage', repoName: 'pentest-garage-walkthroughs', repoUrl: 'https://github.com/root-amar/pentest-garage-walkthroughs', dir: 'C:/kali_shared/Ethical Hacking/pentest_garage' },
  { platform: 'TryHackMe', repoName: 'tryhackme-walkthroughs', repoUrl: 'https://github.com/root-amar/tryhackme-walkthroughs', dir: 'C:/kali_shared/Ethical Hacking/tryhackme' }
];

const targetContentDir = 'C:/kali_shared/Ethical Hacking/amar-portfolio/content/walkthroughs';
const targetImagesDir = 'C:/kali_shared/Ethical Hacking/amar-portfolio/public/images/walkthroughs';
const targetIndexFile = 'C:/kali_shared/Ethical Hacking/amar-portfolio/src/data/walkthroughs-index.json';

if (!fs.existsSync(targetContentDir)) fs.mkdirSync(targetContentDir, { recursive: true });
if (!fs.existsSync(targetImagesDir)) fs.mkdirSync(targetImagesDir, { recursive: true });

// Explicit slugs to preserve existing links and provide clean URLs
const slugMap = {
  // Existing established slugs
  'tryhackme/cyborg': 'cyborg',
  'tryhackme/attacktivedirectory': 'attacktivedirectory',
  'pentest_garage/Linux Intermediate/Scheduled Task PrivEsc': 'level-26-scheduled-task-privesc',
  'pentest_garage/Linux Beginner/Multi-layer Decompression': 'level-16-multi-layer-decompression',
  'INE/eJPT/Host & Network Penetration Testing/Exploitation CTF 1': 'ejpt-exploitation-ctf-1',
  'INE/eJPT/Host & Network Penetration Testing/Exploitation CTF 2': 'ine-exploitation-ctf-2',
  'INE/eJPT/Host & Network Penetration Testing/Exploitation CTF 3': 'ine-exploitation-ctf-3',

  // INE Labs
  'INE/eJPT/Assessment Methodologies/Information Gathering CTF 1': 'ine-information-gathering-ctf-1',
  'INE/eJPT/Assessment Methodologies/Information Gathering CTF 2': 'ine-information-gathering-ctf-2',
  'INE/eJPT/Assessment Methodologies/Information Gathering CTF 3': 'ine-information-gathering-ctf-3',
  'INE/eJPT/Assessment Methodologies/Information Gathering CTF 4': 'ine-information-gathering-ctf-4',
  'INE/eJPT/Host & Network Penetration Testing/System-Host Based Attacks CTF 1': 'ine-system-host-based-attacks-ctf-1',
  'INE/eJPT/Host & Network Penetration Testing/System-Host Based Attacks CTF 2': 'ine-system-host-based-attacks-ctf-2',
  'INE/eJPT/Host & Network Penetration Testing/The Metasploit Framework CTF1': 'ine-the-metasploit-framework-ctf-1',
  'INE/eJPT/Host & Network Penetration Testing/The Metasploit Framework CTF 2': 'ine-the-metasploit-framework-ctf-2',
  'INE/eJPT/Host & Network Penetration Testing/Network Based Attacks CTF 1': 'ine-network-based-attacks-ctf-1',
  'INE/eJPT/Host & Network Penetration Testing/Post-Exploitation CTF 1': 'ine-post-exploitation-ctf-1',
  'INE/eJPT/Host & Network Penetration Testing/Post-Exploitation CTF 2': 'ine-post-exploitation-ctf-2',
  'INE/eJPT/Web Application Penetration Testing/Web Application Penetration Testing CTF 1': 'ine-web-application-penetration-testing-ctf-1',
  'INE/eWPT/Web Application Pentesting Foundations/Introduction to Web Application Security Testing': 'ine-introduction-to-web-application-security-testing',
  'INE/eWPT/Web Application Penetration Testing/web Fingerprinting and Enumeration': 'ine-web-fingerprinting-and-enumeration',

  // Pentest Garage
  'pentest_garage/AI/AI Prompt Safeguard Level 1': 'pg-ai-prompt-safeguard-level-1',
  'pentest_garage/Buffer Overflow/Easy_Overflow': 'pg-easy-overflow',
  'pentest_garage/Linux Basic/Hidden file': 'pg-hidden-file',
  'pentest_garage/Linux Beginner/Character Stream Translation': 'pg-character-stream-translation',
  'pentest_garage/Linux Hard/Level 45 - The Grand Capstone': 'pg-level-45-the-grand-capstone',
  'pentest_garage/Linux Intermediate/Crash Dump & Swap Analysis': 'pg-crash-dump-swap-analysis',
  'pentest_garage/Web Security/Broken Access Control': 'pg-broken-access-control',
  'pentest_garage/Web Security/Command Injection': 'pg-command-injection',
  'pentest_garage/Web Security/Sensitive Data Exposure': 'pg-sensitive-data-exposure',
  'pentest_garage/Web Security/Subm1t4T1ck3t': 'pg-subm1t4t1ck3t',
  'pentest_garage/Web Security/Templates': 'pg-templates-ssti',
};

function getSlug(dirPath) {
  const norm = dirPath.replace(/\\/g, '/');
  for (const [key, slug] of Object.entries(slugMap)) {
    if (norm.endsWith(key)) return slug;
  }
  // Fallback slug
  return path.basename(dirPath).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

const items = [];
const usedSlugs = new Set();
let totalImagesCopied = 0;
const missingImages = [];

for (const root of walkRoots) {
  function scan(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const ent of entries) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        if (ent.name === '.git' || ent.name === 'node_modules' || ent.name === 'images' || ent.name === 'scripts') continue;
        scan(full);
      } else if (ent.name.endsWith('.md')) {
        const rel = path.relative(root.dir, full).replace(/\\/g, '/');
        const isRoot = !rel.includes('/');
        const isTemplate = ent.name.toLowerCase().includes('template');
        const isTrackOverview = [
          'eJPT/README.md',
          'eJPT/Host & Network Penetration Testing/README.md',
          'eJPT/Web Application Penetration Testing/README.md',
          'eWPT/README.md',
          'eWPT/Web Application Pentesting Foundations/README.md',
          'eWPT/Web Application Penetration Testing/README.md',
          'Linux Beginner/README.md',
          'Linux Intermediate/README.md',
          'Buffer Overflow/README.md'
        ].includes(rel);
        
        if (isRoot || isTemplate || isTrackOverview) {
          continue;
        }

        const rawContent = fs.readFileSync(full, 'utf8');
        const walkDir = path.dirname(full);
        const slug = getSlug(walkDir);

        if (usedSlugs.has(slug)) {
          throw new Error(`Duplicate slug detected: ${slug} at ${full}`);
        }
        usedSlugs.add(slug);

        // Copy images
        const sourceImagesDir = path.join(walkDir, 'images');
        const destImagesDir = path.join(targetImagesDir, slug);
        if (fs.existsSync(sourceImagesDir)) {
          if (!fs.existsSync(destImagesDir)) fs.mkdirSync(destImagesDir, { recursive: true });
          const imgFiles = fs.readdirSync(sourceImagesDir);
          for (const img of imgFiles) {
            fs.copyFileSync(path.join(sourceImagesDir, img), path.join(destImagesDir, img));
            totalImagesCopied++;
          }
        }

        // Parse Metadata
        // 1. Title
        let title = path.basename(walkDir);
        const h1Match = rawContent.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || rawContent.match(/^#\s+(.*)$/m);
        if (h1Match) {
          title = h1Match[1].replace(/<[^>]+>/g, '').trim().replace(/^[\uD800-\uDBFF\uDC00-\uDFFF\u2600-\u27BF\s]+|[\uD800-\uDBFF\uDC00-\uDFFF\u2600-\u27BF\s]+$/g, '').trim();
        }

        // 2. Platform
        const platform = root.platform;

        // 3. Category
        let category = 'Security Research';
        const catMatch = rawContent.match(/\*\*Category:\*\*\s*([^\s|]+(?:\s+[^\s|]+)*)/i) ||
                         rawContent.match(/\[Category\s*-\s*([^\]]+)\]/i);
        if (catMatch) {
          category = catMatch[1].trim();
        } else if (walkDir.includes('Assessment Methodologies')) {
          category = 'Assessment Methodologies';
        } else if (walkDir.includes('Host & Network Penetration Testing')) {
          category = 'Host & Network Penetration Testing';
        } else if (walkDir.includes('Web Application Pentesting Foundations')) {
          category = 'Web Application Pentesting Foundations';
        } else if (walkDir.includes('Web Application Penetration Testing')) {
          category = 'Web Application Penetration Testing';
        } else if (walkDir.includes('Web Security')) {
          category = 'Web Security';
        } else if (walkDir.includes('Linux Intermediate')) {
          category = 'Linux Internals';
        } else if (walkDir.includes('Linux Beginner') || walkDir.includes('Linux Basic')) {
          category = 'Linux Fundamentals';
        } else if (walkDir.includes('Linux Hard')) {
          category = 'Advanced Systems';
        } else if (walkDir.includes('AI')) {
          category = 'Offensive AI';
        } else if (walkDir.includes('Buffer Overflow')) {
          category = 'Buffer Overflow';
        } else if (platform === 'TryHackMe') {
          category = 'Machine Exploitation';
        }

        // 4. Difficulty
        let difficulty = null;
        const diffMatch = rawContent.match(/\*\*Difficulty:\*\*\s*(Easy|Medium|Hard|Insane)/i) ||
                          rawContent.match(/Difficulty:<\/b>\s*([A-Za-z]+)/i) ||
                          rawContent.match(/\[Difficulty\s*-\s*([^\]]+)\]/i);
        if (diffMatch) {
          const rawDiff = diffMatch[1].trim();
          if (rawDiff.toLowerCase().includes('easy')) difficulty = 'Easy';
          else if (rawDiff.toLowerCase().includes('medium')) difficulty = 'Medium';
          else if (rawDiff.toLowerCase().includes('hard')) difficulty = 'Hard';
          else if (rawDiff.toLowerCase().includes('insane')) difficulty = 'Insane';
        }

        // 5. Date
        let date = '2026-10';
        const dateMatch = rawContent.match(/Date Completed:\s*([^<\n\r]+)/i) || rawContent.match(/completed on\s*([^.]+)/i);
        if (dateMatch) {
          date = dateMatch[1].trim();
        }

        // 6. Target OS
        let targetOS = 'Linux';
        const osMatch = rawContent.match(/Target OS:\*\*\s*([^<\n\r|]+)/i) || rawContent.match(/Target Operating System:\*\*\s*([^<\n\r]+)/i);
        if (osMatch) targetOS = osMatch[1].trim();

        // 7. Target IP / Host
        let targetIP = null;
        const ipMatch = rawContent.match(/Target IP:\*\*\s*`?([^`<\n\r|]+)`?/i) ||
                        rawContent.match(/Target Container:\*\*\s*`?([^`<\n\r]+)`?/i) ||
                        rawContent.match(/Target Host:\*\*\s*`?([^`<\n\r|]+)`?/i);
        if (ipMatch) targetIP = ipMatch[1].trim();

        // 8. Flags / Points
        let flagsCaptured = 'Completed';
        const flagMatch = rawContent.match(/Status\s*-\s*Solved\s*\(([^)]+)\)/i) ||
                          rawContent.match(/Points:\*\*\s*(\d+\s*pts?)/i) ||
                          rawContent.match(/Flags%20Captured-([^-?]+)-/i) ||
                          rawContent.match(/Difficulty\s*-\s*Medium\s*\(([^)]+)\)/i);
        if (flagMatch) {
          flagsCaptured = decodeURIComponent(flagMatch[1].trim());
        }

        // 9. Summary / Excerpt
        let excerpt = '';
        const objMatch = rawContent.match(/##\s*[^\n]*Objective[^\n]*\n+>\s*\*?\*?([^\n]+)/i);
        if (objMatch) {
          excerpt = objMatch[1].replace(/\*\*/g, '').trim();
        } else {
          // Take first non-badge paragraph
          const lines = rawContent.split('\n');
          for (const l of lines) {
            const trimmed = l.trim();
            if (trimmed && !trimmed.startsWith('<') && !trimmed.startsWith('#') && !trimmed.startsWith('[!') && !trimmed.startsWith('---') && !trimmed.startsWith('|')) {
              excerpt = trimmed.slice(0, 200) + '...';
              break;
            }
          }
        }

        // 10. MITRE ATT&CK Mapping
        const mitreAttack = [];
        const mitreTableMatch = rawContent.match(/##\s*[^\n]*MITRE ATT&CK[^\n]*\n+([\s\S]*?)(?=\n##|\n---|$)/i);
        if (mitreTableMatch) {
          const rows = mitreTableMatch[1].split('\n').filter(r => r.includes('|') && !r.includes(':---'));
          for (const r of rows) {
            const cols = r.split('|').map(c => c.trim()).filter(Boolean);
            const idMatch = cols.length >= 2 ? cols[1].match(/(T\d+(?:\.\d+)?)/) : null;
            if (cols.length >= 3 && idMatch) {
              mitreAttack.push({
                tactic: cols[0].replace(/\*\*/g, ''),
                techniqueId: idMatch[1],
                techniqueName: cols[2]
              });
            }
          }
        }

        // 11. CVSS Scoring
        let cvss = null;
        const cvssTableMatch = rawContent.match(/##\s*[^\n]*Vulnerability Risk Ratings[^\n]*\n+([\s\S]*?)(?=\n##|\n---|$)/i);
        if (cvssTableMatch) {
          const rows = cvssTableMatch[1].split('\n').filter(r => r.includes('CVSS:3.1'));
          if (rows.length > 0) {
            const cols = rows[0].split('|').map(c => c.trim()).filter(Boolean);
            if (cols.length >= 4) {
              const scoreVal = parseFloat(cols[2].replace(/\*\*/g, ''));
              let sev = 'High';
              if (cols[1].toLowerCase().includes('critical')) sev = 'Critical';
              else if (cols[1].toLowerCase().includes('high')) sev = 'High';
              else if (cols[1].toLowerCase().includes('medium')) sev = 'Medium';
              else if (cols[1].toLowerCase().includes('low')) sev = 'Low';
              cvss = {
                finding: cols[0].replace(/\*\*/g, ''),
                severity: sev,
                score: isNaN(scoreVal) ? 7.5 : scoreVal,
                vector: cols[3].replace(/`/g, '')
              };
            }
          }
        }

        // 12. Headings for Table of Contents
        const headings = [];
        const headingRegex = /^(#{2,3})\s+(.*)$/gm;
        let hm;
        while ((hm = headingRegex.exec(rawContent)) !== null) {
          const level = hm[1].length;
          const rawTitle = hm[2].replace(/<[^>]+>/g, '').trim();
          const cleanTitle = rawTitle.replace(/^[\uD800-\uDBFF\uDC00-\uDFFF\u2600-\u27BF\s]+/, '').trim();
          const id = cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
          headings.push({ level, title: cleanTitle, id });
        }

        // 13. Rewrite image paths in Markdown
        // Matches ./images/xxx or images/xxx
        let processedMarkdown = rawContent.replace(
          /(src=["']|\()(\.?\/)?images\/([^"')\s]+)(["']|\))/g,
          `$1/images/walkthroughs/${slug}/$3$4`
        );

        // Remove top "Back to Tracker" banner if present
        processedMarkdown = processedMarkdown.replace(
          /<div align="center">\s*<a href="[^"]*README\.md">[\s\S]*?<\/a>\s*<\/div>/i,
          ''
        );

        // Verify image references
        const imgRegex = /<img[^>]+src=["']([^"']+)["']|!\[[^\]]*\]\(([^)]+)\)/g;
        let im;
        while ((im = imgRegex.exec(rawContent)) !== null) {
          const ref = im[1] || im[2];
          if (ref.includes('images/')) {
            const fileName = path.basename(decodeURIComponent(ref));
            const expectedPath = path.join(walkDir, 'images', fileName);
            if (!fs.existsSync(expectedPath)) {
              missingImages.push({ slug, ref, expectedPath });
            }
          }
        }

        // Write processed markdown to content directory
        const outMdPath = path.join(targetContentDir, `${slug}.md`);
        fs.writeFileSync(outMdPath, processedMarkdown, 'utf8');

        // Extract search body (clean text for fast full-text searching including all commands)
        const searchBody = rawContent
          .replace(/<[^>]+>/g, ' ')
          .replace(/```[a-z0-9_-]*/gi, ' ')
          .replace(/[#*`~[\]()]/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();

        // Relative path to file on GitHub
        const githubFileUrl = `${root.repoUrl}/blob/main/${rel}`;

        items.push({
          slug,
          title,
          platform,
          category,
          difficulty: difficulty || 'Not specified',
          targetOS,
          targetIP,
          date,
          flagsCaptured,
          summary: excerpt,
          githubFileUrl,
          repoName: root.repoName,
          headings,
          mitreAttack,
          cvss,
          searchBody
        });
      }
    }
  }

  scan(root.dir);
}

fs.writeFileSync(targetIndexFile, JSON.stringify(items, null, 2), 'utf8');

console.log('=== SYNC WALKTHROUGHS SUMMARY ===');
console.log(`Total Walkthroughs Processed: ${items.length}`);
console.log(`Total Images Copied: ${totalImagesCopied}`);
console.log(`Missing Image References: ${missingImages.length}`);
if (missingImages.length > 0) {
  console.log('Missing images details:', JSON.stringify(missingImages, null, 2));
}
console.log(`Metadata Index saved to: ${targetIndexFile}`);
