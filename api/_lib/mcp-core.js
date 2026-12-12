// Shared MCP core: read-only guide tools + a stateless Streamable HTTP (JSON-RPC 2.0) handler factory.
// Used by api/mcp.js (public, read-only) and api/mcp-editor.js (signed-in editors).
// Index: api/_data/docs-index.json, generated from docs/ by scripts/build-mcp-index.mjs.
const INDEX = require('../_data/docs-index.json');

const SERVER = {name: 'ammstro-docs', title: 'AMMS user guide', version: '1.1.0'};
const PROTOCOLS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const INSTRUCTIONS =
  `Search and read the AMMS (AMMSTRO aircraft maintenance management system) user guide, ${INDEX.revision}. ` +
  'Use search_docs to find procedures, then get_doc to read the full page before answering. ' +
  'Use get_glossary_term for abbreviations (AJL, LDND, BCLH, PPC, DDL...), get_troubleshooting for error symptoms, ' +
  'and get_learning_path for which chapters a role should read. Always cite the page URL. ' +
  'The guide uses fictional B737 training records (9M-SKA) and confers no maintenance certification or operational release.';

// ---------- search (BM25 over title, headings and body) ----------
const STOP = new Set('a an and are as at be by can do does for from how i in is it of on or the to what when where which who why with my do should'.split(' '));
const tokenize = (s) => (s.toLowerCase().match(/[a-z0-9]+/g) || []).filter((t) => !STOP.has(t));

const docs = INDEX.pages.map((p) => {
  const tf = new Map();
  const add = (text, w) => tokenize(text).forEach((t) => tf.set(t, (tf.get(t) || 0) + w));
  add(p.title, 4);
  add(p.chapter_title, 1);
  add(p.headings.join(' '), 2);
  add(p.markdown, 1);
  let len = 0;
  tf.forEach((v) => (len += v));
  return {p, tf, len};
});
const avgLen = docs.reduce((s, d) => s + d.len, 0) / docs.length;
const df = new Map();
docs.forEach((d) => d.tf.forEach((_, t) => df.set(t, (df.get(t) || 0) + 1)));
const idf = (t) => Math.log(1 + (docs.length - (df.get(t) || 0) + 0.5) / ((df.get(t) || 0) + 0.5));

function parseChapters(spec) {
  // "3-8,22" -> [3,4,5,6,7,8,22]
  const out = [];
  for (const part of String(spec).split(',')) {
    const m = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!m) continue;
    for (let n = +m[1]; n <= +(m[2] || m[1]); n++) out.push(n);
  }
  return out;
}

function findRole(role) {
  if (!role) return null;
  const q = tokenize(role);
  let best = null;
  let bestScore = 0;
  for (const lp of INDEX.learningPaths) {
    const words = new Set(tokenize(lp.role));
    const s = q.filter((t) => words.has(t)).length;
    if (s > bestScore) [best, bestScore] = [lp, s];
  }
  return best;
}

function snippet(md, terms) {
  const paras = md.split(/\n\n+/).filter((x) => !x.startsWith('![') && !x.startsWith('|---'));
  let best = paras[0] || '';
  let bestScore = -1;
  for (const para of paras) {
    const toks = tokenize(para);
    const s = terms.reduce((acc, t) => acc + toks.filter((x) => x === t).length, 0);
    if (s > bestScore) [best, bestScore] = [para, s];
  }
  return best.length > 320 ? best.slice(0, 317) + '…' : best;
}

function search({query, role, chapter, limit = 8}) {
  const terms = tokenize(query || '');
  if (!terms.length) throw new RpcError(-32602, 'query must contain at least one search word');
  let allowed = null;
  if (chapter != null) allowed = new Set([Number(chapter)]);
  const lp = findRole(role);
  if (lp) allowed = new Set([0, 1, 2, ...parseChapters(lp.primary_chapters)]);
  const k1 = 1.2;
  const b = 0.75;
  const scored = [];
  for (const d of docs) {
    if (allowed && !allowed.has(d.p.chapter)) continue;
    let s = 0;
    for (const t of terms) {
      const f = d.tf.get(t);
      if (!f) continue;
      s += idf(t) * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / avgLen)));
    }
    if (s > 0) scored.push([s, d.p]);
  }
  scored.sort((x, y) => y[0] - x[0]);
  const n = Math.max(1, Math.min(20, Number(limit) || 8));
  return {
    query,
    role_filter: lp ? lp.role : null,
    results: scored.slice(0, n).map(([s, p]) => ({
      title: p.title,
      chapter: p.chapter ? `${p.chapter}. ${p.chapter_title}` : p.chapter_title,
      path: p.path,
      url: p.url,
      score: +s.toFixed(2),
      snippet: snippet(p.markdown, terms),
    })),
  };
}

// ---------- tools ----------
const READ_TOOLS = [
  {
    name: 'search_docs',
    title: 'Search the AMMS user guide',
    description:
      'Full-text search across all AMMS user guide procedures. Returns ranked pages with a snippet and URL. ' +
      'Optionally limit to a role\'s learning path (e.g. "Planner", "Production Control", "Tech Records") or one chapter number.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {type: 'string', description: 'What to look for, e.g. "work package cannot start" or "unlock account"'},
        role: {type: 'string', description: 'Optional role name to restrict results to that role\'s primary chapters (plus 1-2 and reference)'},
        chapter: {type: 'integer', minimum: 0, maximum: 24, description: 'Optional chapter number (0 = reference section)'},
        limit: {type: 'integer', minimum: 1, maximum: 20, default: 8},
      },
      required: ['query'],
    },
    annotations: {readOnlyHint: true, openWorldHint: false},
    run: (a) => search(a),
  },
  {
    name: 'get_doc',
    title: 'Read a guide page',
    description: 'Return the full Markdown of one guide page (steps, figures as image URLs, tables). Pass the path or URL from search_docs or list_chapters.',
    inputSchema: {
      type: 'object',
      properties: {path: {type: 'string', description: 'e.g. "/guide/administration-and-access/unlock-an-account" or the full https URL'}},
      required: ['path'],
    },
    annotations: {readOnlyHint: true, openWorldHint: false},
    run: ({path}) => {
      const p0 = String(path || '').replace(/^https?:\/\/[^/]+/, '').replace(/[?#].*$/, '').replace(/\/$/, '');
      const page = INDEX.pages.find((p) => p.path === p0);
      if (!page) {
        const chap = INDEX.chapters.find((c) => c.url.endsWith(p0));
        if (chap) return {chapter: chap.title, url: chap.url, topics: chap.topics};
        throw new RpcError(-32602, `No page at ${p0}. Use search_docs or list_chapters to find a valid path.`);
      }
      const ch = INDEX.chapters.find((c) => c.number === page.chapter);
      const i = ch.topics.findIndex((t) => t.path === page.path);
      return {
        title: page.title,
        chapter: page.chapter ? `${page.chapter}. ${page.chapter_title}` : page.chapter_title,
        url: page.url,
        previous: ch.topics[i - 1]?.path || null,
        next: ch.topics[i + 1]?.path || null,
        markdown: page.markdown,
      };
    },
  },
  {
    name: 'list_chapters',
    title: 'List chapters and topics',
    description: 'Table of contents: the 24 chapters plus the reference section, each with its topic pages and paths.',
    inputSchema: {type: 'object', properties: {chapter: {type: 'integer', minimum: 0, maximum: 24, description: 'Optional: only this chapter'}}},
    annotations: {readOnlyHint: true, openWorldHint: false},
    run: ({chapter} = {}) => ({
      revision: INDEX.revision,
      chapters: INDEX.chapters.filter((c) => chapter == null || c.number === Number(chapter)),
    }),
  },
  {
    name: 'get_glossary_term',
    title: 'Look up a glossary term',
    description: 'Meaning of an AMMS term or abbreviation as used in the guide (AD, AJL, AMP, BCLH, DDL, LDND, MOC, PPC, Task Card, Work Package...). Omit term to list all.',
    inputSchema: {type: 'object', properties: {term: {type: 'string'}}},
    annotations: {readOnlyHint: true, openWorldHint: false},
    run: ({term} = {}) => {
      if (!term) return {terms: INDEX.glossary};
      const q = term.trim().toLowerCase();
      const exact = INDEX.glossary.filter((g) => g.term.toLowerCase() === q || g.term.toLowerCase().split(' and ').includes(q));
      const hits = exact.length ? exact : INDEX.glossary.filter((g) => g.term.toLowerCase().includes(q) || g.meaning.toLowerCase().includes(q));
      return {term, matches: hits, url: `${INDEX.site}/guide/reference/glossary`};
    },
  },
  {
    name: 'get_troubleshooting',
    title: 'Troubleshoot a symptom',
    description: 'Match what the user sees (e.g. "upload rejected", "work package cannot start", "stock present but unavailable") to the guide\'s check-and-next-action guidance, plus related pages.',
    inputSchema: {type: 'object', properties: {symptom: {type: 'string'}}, required: ['symptom']},
    annotations: {readOnlyHint: true, openWorldHint: false},
    run: ({symptom}) => {
      const terms = tokenize(symptom);
      const ranked = INDEX.troubleshooting
        .map((t) => {
          const toks = new Set(tokenize(t.symptom + ' ' + t.action));
          const head = new Set(tokenize(t.symptom));
          return [terms.reduce((s, x) => s + (head.has(x) ? 2 : toks.has(x) ? 1 : 0), 0), t];
        })
        .filter(([s]) => s > 0)
        .sort((a, b) => b[0] - a[0])
        .slice(0, 3)
        .map(([, t]) => t);
      return {
        symptom,
        matches: ranked,
        related_pages: search({query: symptom, limit: 4}).results.map(({title, url, path}) => ({title, url, path})),
        escalation:
          'Escalation notes should include the safe message, time, organization, aircraft/record identity, current role, action and observed saved state. Exclude passwords, tokens, private keys and unnecessary personal information.',
        url: `${INDEX.site}/guide/reference/common-problems-and-safe-recovery`,
      };
    },
  },
  {
    name: 'get_learning_path',
    title: 'Learning path for a role',
    description: 'Which chapters a role should read and which handoffs it must understand. Omit role to list all 13 roles. A learning path grants no account permission.',
    inputSchema: {type: 'object', properties: {role: {type: 'string', description: 'e.g. "Planner", "SCM", "Tech Records", "Line execution"'}}},
    annotations: {readOnlyHint: true, openWorldHint: false},
    run: ({role} = {}) => {
      if (!role) return {roles: INDEX.learningPaths, note: 'Everyone starts with chapters 1-2.'};
      const lp = findRole(role);
      if (!lp) return {role, match: null, roles: INDEX.learningPaths.map((r) => r.role)};
      const nums = [...new Set([1, 2, ...parseChapters(lp.primary_chapters)])];
      return {
        role: lp.role,
        primary_chapters: lp.primary_chapters,
        handoffs: lp.handoffs,
        reading_order: nums.map((n) => {
          const c = INDEX.chapters.find((x) => x.number === n);
          return {chapter: n, title: c.title, url: c.url, topics: c.topics.length};
        }),
        note: 'Everyone starts with chapters 1-2. A learning path does not grant any account permission.',
      };
    },
  },
];

// ---------- JSON-RPC ----------
class RpcError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

async function handle(msg, ctx) {
  const {id, method, params = {}} = msg || {};
  const isNotification = id === undefined || id === null;
  try {
    if (!msg || msg.jsonrpc !== '2.0' || typeof method !== 'string') throw new RpcError(-32600, 'Invalid Request');
    let result;
    switch (method) {
      case 'initialize': {
        const v = PROTOCOLS.includes(params.protocolVersion) ? params.protocolVersion : PROTOCOLS[0];
        result = {protocolVersion: v, capabilities: {tools: {listChanged: false}}, serverInfo: ctx.serverInfo, instructions: ctx.instructions};
        break;
      }
      case 'ping':
        result = {};
        break;
      case 'tools/list':
        result = {tools: ctx.tools.map(({run, ...t}) => t)};
        break;
      case 'tools/call': {
        const tool = ctx.tools.find((t) => t.name === params.name);
        if (!tool) throw new RpcError(-32602, `Unknown tool: ${params.name}`);
        try {
          const out = await tool.run(params.arguments || {}, ctx);
          result = {content: [{type: 'text', text: JSON.stringify(out, null, 2)}], structuredContent: out, isError: false};
        } catch (e) {
          result = {content: [{type: 'text', text: e.message}], isError: true};
        }
        break;
      }
      case 'resources/list':
        result = {resources: []};
        break;
      case 'prompts/list':
        result = {prompts: []};
        break;
      default:
        if (method.startsWith('notifications/')) return null;
        throw new RpcError(-32601, `Method not found: ${method}`);
    }
    return isNotification ? null : {jsonrpc: '2.0', id, result};
  } catch (e) {
    if (isNotification) return null;
    return {jsonrpc: '2.0', id: id ?? null, error: {code: e.code || -32603, message: e.message}};
  }
}

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version');
  res.setHeader('Access-Control-Expose-Headers', 'Mcp-Session-Id, WWW-Authenticate');
}

// opts: {name, tools, instructions, serverInfo, authenticate(req,res) -> ctx|null (null = response already sent)}
function makeHandler(opts) {
  return async function handler(req, res) {
  cors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method === 'GET') {
    // No server-initiated stream in stateless mode; browsers get a pointer.
    if ((req.headers.accept || '').includes('text/event-stream')) return res.status(405).setHeader('Allow', 'POST').end();
    return res.status(200).json({
      name: opts.serverInfo.name,
      description: opts.description,
      revision: INDEX.revision,
      tools: opts.tools.map((t) => t.name),
      docs: `${INDEX.site}/mcp-server`,
    });
  }
  if (req.method === 'DELETE') return res.status(405).setHeader('Allow', 'POST').end();
  if (req.method !== 'POST') return res.status(405).setHeader('Allow', 'POST, GET, OPTIONS').end();

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({jsonrpc: '2.0', id: null, error: {code: -32700, message: 'Parse error'}});
    }
  }
  let ctx = {tools: opts.tools, instructions: opts.instructions, serverInfo: opts.serverInfo};
  if (opts.authenticate) {
    const auth = await opts.authenticate(req, res);
    if (!auth) return; // 401 already sent
    ctx = {...ctx, ...auth};
  }
  const batch = Array.isArray(body);
  const replies = (await Promise.all((batch ? body : [body]).map((m) => handle(m, ctx)))).filter(Boolean);
  if (!replies.length) return res.status(202).end();
  res.setHeader('Content-Type', 'application/json');
  return res.status(200).send(JSON.stringify(batch ? replies : replies[0]));
};
}

module.exports = {INDEX, READ_TOOLS, SERVER, INSTRUCTIONS, RpcError, tokenize, search, makeHandler, cors};
