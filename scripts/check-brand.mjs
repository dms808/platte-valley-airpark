#!/usr/bin/env node
/**
 * Fail if public-site source introduces a color or font outside the
 * approved 18V palette. See docs/brand-guidelines.md.
 *
 * Allowlist (exact):
 *   #000000 #ef1100 #f7f7f7 #ffffff
 *   #bf0e00 hover, #fde2e0 wash, #d9d9d9 line, #4a4a4a muted ink
 *   plus #000 / #fff and 8-digit alpha forms of those 6-digit colors
 *   (for example #ffffff80, #000000e6)
 *   plus rgb()/rgba() of the same channels
 *
 * Documented exceptions:
 *   #0a66c2 in src/components/RunwayReports.tsx — LinkedIn "in" badge
 *   dashboard.html may keep the system UI font stack and monospace
 *
 * Scanned: codex-redesign/site, public, src, tailwind.config.ts,
 * dashboard.html, and committed out/ HTML+CSS except out/_next
 * (leftover Next chunks no page links). Hex is read from CSS,
 * <style> blocks, and style attributes, not from prose (#111, #hashtags).
 */
import fs from 'fs';
import path from 'path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

const ALLOWED_6 = new Set([
  '000000',
  'ef1100',
  'f7f7f7',
  'ffffff',
  'bf0e00',
  'fde2e0',
  'd9d9d9',
  '4a4a4a',
]);

const ALLOWED_RGB = new Set([
  '0,0,0',
  '239,17,0',
  '247,247,247',
  '255,255,255',
  '191,14,0',
  '253,226,224',
  '217,217,217',
  '74,74,74',
]);

const FONT_OK = new Set([
  'dm sans',
  'libre caslon display',
  'georgia',
  'serif',
  'arial',
  'sans-serif',
  'monospace',
  'inherit',
  'var(--sans)',
  'var(--serif)',
]);

const DASHBOARD_STACK = [
  '-apple-system',
  'blinkmacsystemfont',
  'sf pro display',
  'helvetica neue',
  'sans-serif',
];

const FILE_HEX_EXCEPTIONS = new Map([
  ['src/components/RunwayReports.tsx', new Set(['0a66c2'])],
]);

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '_next') continue;
      walk(full, acc);
    } else if (/\.(html|css|tsx|ts)$/.test(entry.name)) {
      acc.push(full);
    }
  }
  return acc;
}

function filesToScan() {
  const list = [];
  for (const dir of ['codex-redesign/site', 'public', 'src', 'out']) {
    walk(path.join(root, dir), list);
  }
  for (const file of ['tailwind.config.ts', 'dashboard.html']) {
    const full = path.join(root, file);
    if (fs.existsSync(full)) list.push(full);
  }
  return [...new Set(list)];
}

function lineNumber(text, index) {
  return text.slice(0, index).split('\n').length;
}

function cssContexts(rel, text) {
  if (rel.endsWith('.css') || rel === 'tailwind.config.ts' || rel === 'dashboard.html') {
    if (rel === 'dashboard.html') {
      const blocks = [];
      const re = /<style[\s\S]*?<\/style>/gi;
      let m;
      while ((m = re.exec(text))) blocks.push({ start: m.index, css: m[0] });
      return blocks;
    }
    return [{ start: 0, css: text }];
  }
  const blocks = [];
  const styleTag = /<style[\s\S]*?<\/style>/gi;
  let m;
  while ((m = styleTag.exec(text))) blocks.push({ start: m.index, css: m[0] });
  const attr = /style\s*=\s*"([^"]*)"/gi;
  while ((m = attr.exec(text))) blocks.push({ start: m.index, css: m[1] });
  const arb = /\[(#[0-9a-fA-F]{3,8})\]/g;
  while ((m = arb.exec(text))) blocks.push({ start: m.index, css: m[1] });
  const fontObj = /fontFamily\s*:\s*('[^']*'|"[^"]*")/g;
  while ((m = fontObj.exec(text))) blocks.push({ start: m.index, css: `font-family:${m[1]}` });
  return blocks;
}

function hexAllowed(hex, rel) {
  const h = hex.toLowerCase();
  const extra = FILE_HEX_EXCEPTIONS.get(rel);
  if (extra && extra.has(h)) return true;
  if (h.length === 3) return h === '000' || h === 'fff';
  if (h.length === 4) return false;
  if (h.length === 6) return ALLOWED_6.has(h);
  if (h.length === 8) return ALLOWED_6.has(h.slice(0, 6));
  return false;
}

function checkHex(rel, text, css, base, errors) {
  const re = /#([0-9a-fA-F]{3,8})\b/g;
  let m;
  while ((m = re.exec(css))) {
    if (!hexAllowed(m[1], rel)) {
      errors.push(`${rel}:${lineNumber(text, base + m.index)} color #${m[1]} is not in the 18V palette`);
    }
  }
  const rgb = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/gi;
  while ((m = rgb.exec(css))) {
    const key = `${m[1]},${m[2]},${m[3]}`;
    if (!ALLOWED_RGB.has(key)) {
      errors.push(`${rel}:${lineNumber(text, base + m.index)} color rgba(${key}) is not in the 18V palette`);
    }
  }
}

function familiesOf(value) {
  return value
    .split(',')
    .map((part) => part.trim().replace(/^['"]|['"]$/g, '').toLowerCase())
    .filter(Boolean);
}

function fontsAllowed(families, rel) {
  if (rel === 'dashboard.html' || rel.endsWith('/dashboard.html')) {
    const same = families.length === DASHBOARD_STACK.length && families.every((f, i) => f === DASHBOARD_STACK[i]);
    if (same) return true;
  }
  return families.every((f) => FONT_OK.has(f));
}

function checkFonts(rel, text, css, base, errors) {
  const re = /font-family\s*:\s*([^;}{]+)/gi;
  let m;
  while ((m = re.exec(css))) {
    const families = familiesOf(m[1]);
    if (!fontsAllowed(families, rel)) {
      errors.push(`${rel}:${lineNumber(text, base + m.index)} font-family not approved: ${m[1].trim()}`);
    }
  }
}

const errors = [];
for (const full of filesToScan()) {
  const rel = path.relative(root, full).split(path.sep).join('/');
  const text = fs.readFileSync(full, 'utf8');
  for (const block of cssContexts(rel, text)) {
    checkHex(rel, text, block.css, block.start, errors);
    checkFonts(rel, text, block.css, block.start, errors);
  }
}

if (errors.length) {
  console.error(`Brand check failed (${errors.length}):`);
  for (const err of errors) console.error(`  ${err}`);
  process.exit(1);
}
console.log(`Brand check passed (${filesToScan().length} files).`);
