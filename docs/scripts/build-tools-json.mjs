#!/usr/bin/env node
// Regenerates tools.json from the latest public GitHub releases.
// Only tools listed in tools.meta.json are included (the allowlist), and only
// from repos in meta.allowedRepos. Read-only: it calls the public GitHub API.
// Optional: set GITHUB_TOKEN to raise the rate limit (never stored anywhere).
//
//   node scripts/build-tools-json.mjs          -> writes tools.json
//   node scripts/build-tools-json.mjs --check  -> exits 1 if tools.json is out of date

import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const meta = JSON.parse(await readFile(path.join(root, 'tools.meta.json'), 'utf8'));
const allowed = new Set(meta.allowedRepos || []);

const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'tools-dashboard-builder' };
if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;

const cache = new Map();
async function releases(repo) {
  if (!cache.has(repo)) {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`, { headers });
    if (!res.ok) throw new Error(`${repo}: GitHub API ${res.status}`);
    cache.set(repo, await res.json());
  }
  return cache.get(repo);
}

const tools = [];
for (const t of meta.tools) {
  if (!allowed.has(t.repo)) throw new Error(`${t.id}: repo ${t.repo} is not in allowedRepos`);
  const list = (await releases(t.repo))
    .filter(r => !r.draft && r.tag_name.startsWith(t.tagPrefix))
    .sort((a, b) => new Date(b.published_at) - new Date(a.published_at));
  const rel = list[0];
  if (!rel) { console.warn(`! ${t.id}: no release found, skipped`); continue; }
  const re = new RegExp(t.asset);
  const asset = rel.assets.find(a => re.test(a.name));
  if (!asset) { console.warn(`! ${t.id}: ${rel.tag_name} has no asset matching ${t.asset}, skipped`); continue; }
  const version = rel.tag_name.slice(t.tagPrefix.length);
  // "Needs testing — last tested version: vX" whenever the released version is not the last tested one.
  const testing = t.testing && t.testing.lastTested && version !== t.testing.lastTested
    ? { needsTesting: true, lastTested: t.testing.lastTested, testingNote: version === t.testing.version ? (t.testing.note || '') : '' }
    : { needsTesting: false };
  tools.push({
    id: t.id,
    name: t.name,
    tagline: t.tagline,
    category: t.category,
    status: t.status,
    version,
    ...testing,
    date: rel.published_at.slice(0, 10),
    download: asset.browser_download_url,
    fileName: asset.name,
    sizeBytes: asset.size,
    whatsNew: rel.html_url,
    releaseTitle: rel.name || rel.tag_name,
    icon: t.icon,
    hue: t.hue,
    howToRun: t.howToRun
  });
}

const latest = tools.map(t => t.date).sort().pop() || '';
const out = { generated: latest, site: meta.site, tools };
const text = JSON.stringify(out, null, 2) + '\n';
const target = path.join(root, 'tools.json');

if (process.argv.includes('--check')) {
  const current = await readFile(target, 'utf8').catch(() => '');
  if (current !== text) { console.log('tools.json is out of date'); process.exit(1); }
  console.log('tools.json is current');
} else {
  await writeFile(target, text);
  console.log(`tools.json: ${tools.length} tools, newest release ${latest}`);
}
