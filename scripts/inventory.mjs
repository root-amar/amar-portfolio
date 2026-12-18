import fs from 'fs';
import path from 'path';

const walkRoots = [
  { platform: 'INE', repo: 'INE', dir: 'C:/kali_shared/Ethical Hacking/INE' },
  { platform: 'Pentest Garage', repo: 'pentest-garage-walkthroughs', dir: 'C:/kali_shared/Ethical Hacking/pentest_garage' },
  { platform: 'TryHackMe', repo: 'tryhackme-walkthroughs', dir: 'C:/kali_shared/Ethical Hacking/tryhackme' }
];

const results = [];

function scanDir(dir, platform, repo) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const ent of entries) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === '.git' || ent.name === 'node_modules' || ent.name === 'images' || ent.name === 'scripts') continue;
      scanDir(full, platform, repo);
    } else if (ent.name.endsWith('.md')) {
      const rootObj = walkRoots.find(w => w.platform === platform);
      const rel = path.relative(rootObj.dir, full).replace(/\\/g, '/');
      const isRoot = !rel.includes('/');
      const isTemplate = ent.name.toLowerCase().includes('template');
      const isTrackOverview = [
        'eJPT/README.md',
        'eJPT/Host & Network Penetration Testing/README.md',
        'eJPT/Web Application Penetration Testing/README.md',
        'Linux Beginner/README.md',
        'Linux Intermediate/README.md',
        'Buffer Overflow/README.md'
      ].includes(rel);
      
      if (isRoot || isTemplate || isTrackOverview) {
        continue;
      }
      
      const content = fs.readFileSync(full, 'utf8');
      const h1Match = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || content.match(/^#\s+(.*)$/m);
      const title = h1Match ? h1Match[1].replace(/<[^>]+>/g, '').trim() : ent.name;

      const imgRegex = /<img[^>]+src=["']([^"']+)["']|!\[[^\]]*\]\(([^)]+)\)/g;
      const images = [];
      let m;
      while ((m = imgRegex.exec(content)) !== null) {
        images.push(m[1] || m[2]);
      }

      results.push({
        platform,
        repo,
        relPath: rel,
        title,
        imageCount: images.length,
        dir: path.dirname(full)
      });
    }
  }
}

for (const w of walkRoots) {
  scanDir(w.dir, w.platform, w.repo);
}

console.log(JSON.stringify(results, null, 2));
console.log('Total walkthroughs found:', results.length);
