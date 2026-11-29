/**
 * Static-site integrity check for GitHub Actions.
 * No dependencies, no build step: verify the deployable files are complete.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const exists = (p) => fs.existsSync(path.join(root, p));

const htmlPath = 'index.html';
if (!exists(htmlPath)) errors.push('missing index.html');
const html = exists(htmlPath) ? fs.readFileSync(path.join(root, htmlPath), 'utf8') : '';

// 1. inline script must parse
const script = html.match(/<script>([\s\S]*?)<\/script>/);
if (!script) {
  errors.push('inline <script> block not found');
} else {
  try {
    new Function(script[1]);
  } catch (e) {
    errors.push('JS syntax error: ' + e.message);
  }
}

// 2. all 100 episodes, each with an original photo and a 4:3 card photo
// entries carry an "id" followed by "name" (single-quoted legacy / JSON-style)
const ids = script
  ? [...new Set([...script[1].matchAll(
      /['"]?id['"]?\s*:\s*['"]([a-z0-9]+)['"]\s*,\s*['"]?name['"]?\s*:/g
    )].map((m) => m[1]))]
  : [];
if (ids.length !== 100) errors.push(`expected 100 artifacts, found ${ids.length}`);
for (const id of ids) {
  for (const f of [`images/${id}.jpg`, `images/${id}_card.jpg`]) {
    if (!exists(f)) errors.push('missing ' + f);
  }
}

// 3. every literal images/*.jpg reference resolves
const refs = new Set([...html.matchAll(/images\/([a-z0-9_]+\.jpg)/g)].map((m) => m[1]));
for (const ref of refs) {
  if (!exists('images/' + ref)) errors.push('missing images/' + ref);
}
// card / detail photos are injected from templates at runtime
for (const tpl of ['images/${d.id}_card.jpg', 'images/${d.id}.jpg']) {
  if (!html.includes(tpl)) errors.push('photo template changed unexpectedly: ' + tpl);
}

// 4. required deployment files
for (const f of ['.nojekyll', 'README.md', 'images/sources.json']) {
  if (!exists(f)) errors.push('missing ' + f);
}

// 5. sanity checks on content
const cctvLinks = (html.match(/tv\.cctv\.com\//g) || []).length;
if (cctvLinks < 100) errors.push(`only ${cctvLinks} CCTV episode links found`);
if (!/target="_blank"/.test(html)) errors.push('external links missing target="_blank"');
const sources = exists('images/sources.json')
  ? JSON.parse(fs.readFileSync(path.join(root, 'images/sources.json'), 'utf8'))
  : {};
if (Object.keys(sources).length !== 100) {
  errors.push(`sources.json has ${Object.keys(sources).length} entries, expected 100`);
}

console.log(`artifacts: ${ids.length}`);
console.log(`photo files: ${fs.readdirSync(path.join(root, 'images')).filter((f) => f.endsWith('.jpg')).length}`);
console.log(`literal image refs: ${refs.size}`);
console.log(`CCTV episode links: ${cctvLinks}`);
console.log(`external links: ${(html.match(/https?:\/\//g) || []).length}`);

if (errors.length) {
  console.error('\nFAILED:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log('\nAll static-site checks passed.');
