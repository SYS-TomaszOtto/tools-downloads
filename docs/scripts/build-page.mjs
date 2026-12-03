#!/usr/bin/env node
// Builds the single self-contained index.html: inlines the Tactile Kit
// (css + js) and a fallback copy of tools.json into src/page.html.
// The page still fetches tools.json when served (GitHub Pages), and uses the
// inlined copy when opened as a file or if the fetch fails.
//
//   node scripts/build-page.mjs [path to tactile-kit folder]

import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import os from 'node:os';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const kit = path.resolve(process.argv[2] || path.join(os.homedir(), 'Projects', 'tactile-kit'));

const [page, css, js, tools] = await Promise.all([
  readFile(path.join(root, 'src', 'page.html'), 'utf8'),
  readFile(path.join(kit, 'tactile.css'), 'utf8'),
  readFile(path.join(kit, 'tactile.js'), 'utf8'),
  readFile(path.join(root, 'tools.json'), 'utf8')
]);

// Keep "</script" sequences from closing the inline blocks early.
const safeJs = js.replace(/<\/script/gi, '<\\/script');
const safeJson = JSON.stringify(JSON.parse(tools)).replace(/</g, '\\u003c');

const out = page
  .replace('/*@KIT_CSS@*/', () => css)
  .replace('/*@KIT_JS@*/', () => safeJs)
  .replace('/*@TOOLS_JSON@*/null', () => safeJson);

if (/@KIT_CSS@|@KIT_JS@|@TOOLS_JSON@/.test(out)) throw new Error('placeholder not replaced');
if (/<(script|link)[^>]+(src|href)=["']https?:/i.test(out)) throw new Error('external resource found');

await writeFile(path.join(root, 'index.html'), out);
console.log(`index.html: ${(out.length / 1024).toFixed(0)} KB`);
