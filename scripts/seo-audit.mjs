#!/usr/bin/env node
/**
 * SEO audit of the prerendered build (dist/sweetestate/browser). Run: npm run seo:audit
 * Checks every page for: title/description presence + length + uniqueness, canonical,
 * one H1 and no skipped heading levels, images with alt + width/height, JSON-LD
 * validity, and internal links that do not resolve to a built page or file.
 * Exits non-zero on errors so it can run in CI.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist', 'sweetestate', 'browser');
if (!existsSync(dist)) {
  console.error('Build output not found. Run "npm run build" first.');
  process.exit(1);
}

// The site may be served from a subfolder (e.g. GitHub Pages: /sweetestate/); links include it.
const basePath = readFileSync(join(dist, 'index.html'), 'utf8').match(/<base href="([^"]*)"/)?.[1] ?? '/';

const pages = [];
(function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (entry === 'index.html') pages.push(full);
  }
})(dist);

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
/** Attribute value. A bare boolean attribute (e.g. `alt`) means an empty value, per the HTML spec. */
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}(?:="([^"]*)")?(?=[\\s>/])`, 'i'));
  return m ? decode(m[1] ?? '') : null;
};

const errors = [];
const warnings = [];
const titles = new Map();
const descriptions = new Map();
const rows = [];

for (const file of pages) {
  const route = '/' + relative(dist, file).split(sep).slice(0, -1).join('/');
  const html = readFileSync(file, 'utf8');
  const noindex = /<meta name="robots" content="noindex/i.test(html);
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? null;
  rows.push({ route, title, desc, noindex });

  if (!title) errors.push(`${route}: missing <title>`);
  else if (!noindex && title.length > 65) warnings.push(`${route}: title ${title.length} chars (aim ≤ 60): ${title}`);
  if (!desc) errors.push(`${route}: missing meta description`);
  else if (!noindex && (desc.length < 70 || desc.length > 165)) warnings.push(`${route}: description ${desc.length} chars (aim 120–160)`);
  if (!noindex) {
    titles.set(title, [...(titles.get(title) ?? []), route]);
    descriptions.set(desc, [...(descriptions.get(desc) ?? []), route]);
    if (!canonical) warnings.push(`${route}: no canonical URL (is siteUrl set?)`);
    if (!/property="og:image"/.test(html)) warnings.push(`${route}: no og:image`);
  }

  // Headings (main content only: skip header/footer chrome).
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? html;
  const levels = [...main.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  const h1s = levels.filter((l) => l === 1).length;
  if (h1s !== 1) errors.push(`${route}: ${h1s} <h1> elements (expected 1)`);
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] > levels[i - 1] + 1) {
      warnings.push(`${route}: heading jumps h${levels[i - 1]} → h${levels[i]}`);
      break;
    }
  }

  // Images.
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    const src = attr(tag, 'src');
    if (attr(tag, 'alt') === null) errors.push(`${route}: <img> without alt: ${src}`);
    if (!attr(tag, 'width') || !attr(tag, 'height')) warnings.push(`${route}: <img> without width/height: ${src}`);
    if (src && !/^(https?:|data:)/.test(src) && !existsSync(join(dist, src.split('?')[0]))) {
      errors.push(`${route}: image not found: ${src}`);
    }
  }

  // JSON-LD must parse.
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(json);
    } catch {
      errors.push(`${route}: invalid JSON-LD`);
    }
  }

  // Internal links.
  for (const [tag] of html.matchAll(/<a\b[^>]*>/g)) {
    const href = attr(tag, 'href');
    if (!href || /^(https?:|mailto:|tel:|#)/.test(href)) continue;
    let path = href.split(/[?#]/)[0];
    if (basePath !== '/' && path.startsWith(basePath)) path = path.slice(basePath.length);
    path = path.replace(/^\//, '');
    if (path.startsWith('admin')) continue; // client-rendered
    const ok =
      path === '' ||
      existsSync(join(dist, path, 'index.html')) ||
      (existsSync(join(dist, path)) && statSync(join(dist, path)).isFile());
    if (!ok) errors.push(`${route}: broken internal link → ${href}`);
  }
}

for (const [t, r] of titles) if (r.length > 1) errors.push(`Duplicate title on ${r.join(', ')}: ${t}`);
for (const [d, r] of descriptions) if (r.length > 1) errors.push(`Duplicate description on ${r.join(', ')}`);

console.log(`Audited ${pages.length} pages.\n`);
if (process.argv.includes('--list')) {
  for (const r of rows.sort((a, b) => a.route.localeCompare(b.route))) {
    console.log(`${r.route}${r.noindex ? '  [noindex]' : ''}\n  T (${r.title.length}): ${r.title}\n  D (${r.desc.length}): ${r.desc}\n`);
  }
}
[...new Set(warnings)].forEach((w) => console.log('WARN  ' + w));
[...new Set(errors)].forEach((e) => console.log('ERROR ' + e));
console.log(`\n${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
