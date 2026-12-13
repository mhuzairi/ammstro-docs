#!/usr/bin/env node
// Builds api/_data/docs-index.json from docs/ for the /mcp endpoint.
// Runs automatically before `npm run build` (see package.json "prebuild").
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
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
    .replace(/\{\/\* generated guide navigation \*\/\}\n*/g, '')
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
const navigation = new Map();

function addPage(file, directory, chapter) {
  const {fm, body} = parseFront(fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n'));
  const id = [directory, fm.id ?? stripNum(path.basename(file, '.md'))].filter(Boolean).join('/');
  const p = fm.slug.startsWith('/') ? '/guide' + fm.slug : '/guide/' + directory + '/' + fm.slug;
  const markdown = clean(body);
  const page = {
    path: p,
    url: SITE + p,
    title: fm.title,
    chapter: chapter?.number ?? 0,
    chapter_title: chapter?.title ?? fm.title,
    headings: [...markdown.matchAll(/^#{2,3}\s+(.*)$/gm)].map((m) => m[1]),
    markdown,
  };
  navigation.set(id, {path: p, prev: fm.pagination_prev, next: fm.pagination_next});
  pages.push(page);
  return {title: fm.title, path: p, position: Number(fm.sidebar_position),
    ...(fm.sidebar_label ? {label: fm.sidebar_label} : {})};
}

const startHere = addPage(path.join(DOCS, 'start-here.md'), '', null);
const categories = fs.readdirSync(DOCS, {withFileTypes: true})
  .filter((entry) => entry.isDirectory())
  .map(({name}) => ({
    name,
    category: JSON.parse(fs.readFileSync(path.join(DOCS, name, '_category_.json'), 'utf8')),
  }))
  .sort((a, b) => a.category.position - b.category.position);

for (const {name, category} of categories) {
  const chapter = {
    number: Number.parseInt(name, 10) || 0,
    title: category.label.replace(/^\d+\.\s*/, ''),
    url: SITE + '/guide' + category.link.slug,
    topics: fs.readdirSync(path.join(DOCS, name)).filter((file) => file.endsWith('.md'))
      .map((file) => addPage(path.join(DOCS, name, file), stripNum(name), {
        number: Number.parseInt(name, 10) || 0,
        title: category.label.replace(/^\d+\.\s*/, ''),
      }))
      .sort((a, b) => a.position - b.position)
      .map(({position, ...topic}) => topic),
  };
  chapters.push(chapter);
}

function target(id) {
  if (!id || id === 'null') return null;
  const entry = navigation.get(id);
  if (!entry) throw new Error('Unknown pagination document ID: ' + id);
  return entry.path;
}

const pageByPath = new Map(pages.map((page) => [page.path, page]));
for (const {path: p, prev, next} of navigation.values()) {
  Object.assign(pageByPath.get(p), {previous: target(prev), next: target(next)});
}
const orderedPages = [pageByPath.get(startHere.path),
  ...chapters.flatMap((chapter) => chapter.topics.map((topic) => pageByPath.get(topic.path)))];

const ref = (slug) => pages.find((p) => p.path === `/guide/reference/${slug}`)?.markdown || '';
const glossary = tableRows(ref('glossary')).map(([term, meaning]) => ({term, meaning}));
const troubleshooting = tableRows(ref('common-problems-and-safe-recovery')).map(([symptom, action]) => ({symptom, action}));
const learningPaths = tableRows(ref('learning-paths-by-responsibility')).map(([role, primary, handoffs]) => ({
  role,
  primary_chapters: primary.replace(/\[(\d+)\]\([^)]*\)/g, '$1'),
  handoffs,
}));

fs.mkdirSync(path.dirname(OUT), {recursive: true});
fs.writeFileSync(
  OUT,
  JSON.stringify({revision: JSON.parse(fs.readFileSync(path.join(ROOT, 'revision.json'), 'utf8')).label, site: SITE, startHere: {title: startHere.title, path: startHere.path, url: SITE + startHere.path}, chapters, pages: orderedPages, glossary, troubleshooting, learningPaths}),
);
console.log(`mcp index: ${pages.length} pages, ${glossary.length} glossary terms, ${troubleshooting.length} problems, ${learningPaths.length} roles`);
