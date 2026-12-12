#!/usr/bin/env node
// Builds api/_data/docs-index.json from docs/ for the /mcp endpoint.
// Runs automatically before `npm run build` (see package.json "prebuild").
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DOCS = path.join(ROOT, 'docs');
const OUT = path.join(ROOT, 'api', '_data', 'docs-index.json');
const SITE = 'https://docs.ammstro.com';

const stripNum = (s) => s.replace(/^\d+-/, '');

function parseFront(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
  const fm = {};
  if (!m) return {fm, body: src};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) fm[kv[1]] = kv[2].replace(/^"(.*)"$/, '$1');
  }
  return {fm, body: src.slice(m[0].length)};
}

// MDX source -> plain Markdown an agent can read
function clean(md) {
  return md
    .replace(/:::info\[([^\]]+)\]\n\n([\s\S]*?)\n\n:::/g, '> **$1:** $2')
    .replace(/<p className="figcaption"><strong>(.*?)<\/strong>\s*(.*?)<\/p>/g, '*$1: $2*')
    .replace(/\]\(\/img\//g, `](${SITE}/img/`)
    .replace(/\]\(\/guide\//g, `](${SITE}/guide/`)
    .replace(/\\([\\*_[\]<>`|{}])/g, '$1')
    .trim();
}

function tableRows(md) {
  return md
    .split('\n')
    .filter((l) => l.startsWith('|') && !/^\|[-|\s]+\|$/.test(l))
    .map((l) => l.slice(1, -1).split(' | ').map((c) => c.trim()))
    .slice(1); // drop header
}

const pages = [];
const chapters = [];
for (const dir of fs.readdirSync(DOCS).sort()) {
  const full = path.join(DOCS, dir);
  if (!fs.statSync(full).isDirectory()) continue;
  const cat = JSON.parse(fs.readFileSync(path.join(full, '_category_.json'), 'utf8'));
  const num = /^\d+/.test(dir) ? parseInt(dir, 10) : 0;
  const chapter = {number: num, title: cat.label.replace(/^\d+\.\s*/, ''), url: `${SITE}/guide/${stripNum(dir)}`, topics: []};
  for (const f of fs.readdirSync(full).filter((x) => x.endsWith('.md')).sort()) {
    const {fm, body} = parseFront(fs.readFileSync(path.join(full, f), 'utf8'));
    const p = `/guide/${stripNum(dir)}/${fm.slug}`;
    const text = clean(body);
    pages.push({
      path: p,
      url: SITE + p,
      title: fm.title,
      chapter: num,
      chapter_title: chapter.title,
      headings: [...text.matchAll(/^###\s+(.*)$/gm)].map((m) => m[1]),
      markdown: text,
    });
    chapter.topics.push({title: fm.title, path: p});
  }
  chapters.push(chapter);
}

const ref = (slug) => pages.find((p) => p.path === `/guide/reference/${slug}`)?.markdown || '';
const glossary = tableRows(ref('glossary')).map(([term, meaning]) => ({term, meaning}));
const troubleshooting = tableRows(ref('common-problems-and-safe-recovery')).map(([symptom, action]) => ({symptom, action}));
const learningPaths = tableRows(ref('learning-paths-by-responsibility')).map(([role, primary, handoffs]) => ({
  role,
  primary_chapters: primary,
  handoffs,
}));

fs.mkdirSync(path.dirname(OUT), {recursive: true});
fs.writeFileSync(
  OUT,
  JSON.stringify({revision: JSON.parse(fs.readFileSync(path.join(ROOT, 'revision.json'), 'utf8')).label, site: SITE, chapters, pages, glossary, troubleshooting, learningPaths}),
);
console.log(`mcp index: ${pages.length} pages, ${glossary.length} glossary terms, ${troubleshooting.length} problems, ${learningPaths.length} roles`);
