// Receives a revision upload from /editor/upload and turns it into a pull request, acting as the editor.
//   POST ?op=chunk     raw bytes (<= 3 MB) -> stored as a git blob, returns its sha
//   POST ?op=finalize  {docx: [sha...], pdf: [sha...]|null, names}
//                      -> reassembles, commits source/ on a new branch, opens the PR
// Auth: X-Upload-Ticket header (sealed, 60 min, issued by the start_revision_upload MCP tool).
// Chunking keeps every request under Vercel's 4.5 MB body limit without extra storage.
const {REPO, open, gh} = require('./_lib/auth');
const CURRENT = require('../revision.json');

const MAX_CHUNK = 3 * 1024 * 1024;
const MAX_TOTAL = 60 * 1024 * 1024;
const api = `/repos/${REPO.owner}/${REPO.name}`;

async function rawBody(req) {
  if (Buffer.isBuffer(req.body)) return req.body;
  const parts = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > MAX_CHUNK + 1024) throw Object.assign(new Error('Chunk too large'), {status: 413});
    parts.push(c);
  }
  return Buffer.concat(parts);
}

async function jsonBody(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
  return JSON.parse((await rawBody(req)).toString('utf8') || '{}');
}

async function assemble(shas, token) {
  if (!Array.isArray(shas) || !shas.length || shas.length > 30) throw Object.assign(new Error('Invalid chunk list'), {status: 400});
  const bufs = [];
  let total = 0;
  for (const sha of shas) {
    if (!/^[0-9a-f]{40}$/.test(sha)) throw Object.assign(new Error('Invalid chunk id'), {status: 400});
    const b = await gh(`${api}/git/blobs/${sha}`, token);
    const buf = Buffer.from(b.content, 'base64');
    total += buf.length;
    if (total > MAX_TOTAL) throw Object.assign(new Error('File too large'), {status: 413});
    bufs.push(buf);
  }
  const file = Buffer.concat(bufs);
  const blob = await gh(`${api}/git/blobs`, token, {method: 'POST', body: JSON.stringify({content: file.toString('base64'), encoding: 'base64'})});
  return {sha: blob.sha, size: file.length, head: file.subarray(0, 8)};
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).setHeader('Allow', 'POST').end();
  const t = open('upload', req.headers['x-upload-ticket']);
  if (!t) return res.status(401).json({error: 'This upload link has expired or is invalid. Ask your AI assistant for a new one (start_revision_upload).'});

  try {
    if (req.query.op === 'chunk') {
      const buf = await rawBody(req);
      if (!buf.length || buf.length > MAX_CHUNK) return res.status(413).json({error: 'Chunk must be 1 byte to 3 MB'});
      const blob = await gh(`${api}/git/blobs`, t.gh, {method: 'POST', body: JSON.stringify({content: buf.toString('base64'), encoding: 'base64'})});
      return res.status(200).json({sha: blob.sha});
    }

    if (req.query.op === 'finalize') {
      const body = await jsonBody(req);
      const docx = await assemble(body.docx, t.gh);
      if (docx.head.toString('latin1', 0, 2) !== 'PK') return res.status(400).json({error: 'The main file is not a .docx (Word) document'});
      const pdf = body.pdf && body.pdf.length ? await assemble(body.pdf, t.gh) : null;
      if (pdf && docx.head && pdf.head.toString('latin1', 0, 5) !== '%PDF-') return res.status(400).json({error: 'The optional file is not a PDF'});

      const revision = {id: t.rev, label: `Rev ${t.rev}`, date: t.date};
      const main = await gh(`${api}/git/ref/heads/main`, t.gh);
      const baseCommit = await gh(`${api}/git/commits/${main.object.sha}`, t.gh);
      const tree = [
        {path: 'source/AMMS_User_Guide.docx', mode: '100644', type: 'blob', sha: docx.sha},
        {path: 'source/revision.json', mode: '100644', type: 'blob', content: JSON.stringify(revision, null, 2) + '\n'},
      ];
      if (pdf) tree.push({path: 'source/AMMS_User_Guide.pdf', mode: '100644', type: 'blob', sha: pdf.sha});
      const newTree = await gh(`${api}/git/trees`, t.gh, {method: 'POST', body: JSON.stringify({base_tree: baseCommit.tree.sha, tree})});
      const commit = await gh(`${api}/git/commits`, t.gh, {
        method: 'POST',
        body: JSON.stringify({
          message: `Upload ${revision.label} source\n\n${t.summary}\n\nSubmitted via the MCP editor by @${t.login}.`,
          tree: newTree.sha,
          parents: [main.object.sha],
        }),
      });
      const branch = `revision/${t.rev}-${Date.now().toString(36)}`;
      await gh(`${api}/git/refs`, t.gh, {method: 'POST', body: JSON.stringify({ref: `refs/heads/${branch}`, sha: commit.sha})});
      const pr = await gh(`${api}/pulls`, t.gh, {
        method: 'POST',
        body: JSON.stringify({
          title: `${revision.label}: ${t.summary.split('\n')[0].slice(0, 80)}`,
          head: branch,
          base: 'main',
          body:
            `## ${revision.label} (${revision.date})\n\n${t.summary}\n\n` +
            `| | |\n|---|---|\n| Proposed by | @${t.login} via MCP editor |\n| Replaces | ${CURRENT.label} (${CURRENT.date}) |\n` +
            `| Word source | ${(docx.size / 1048576).toFixed(1)} MB |\n| PDF | ${pdf ? `${(pdf.size / 1048576).toFixed(1)} MB uploaded` : 'generated automatically'} |\n\n` +
            'The **convert-revision** job will convert the Word file, archive the current revision and post a summary here. ' +
            'Review the Vercel preview, then approve and merge to publish.',
        }),
      });
      return res.status(200).json({pull_request: pr.html_url, number: pr.number, branch, revision: revision.label});
    }

    return res.status(400).json({error: 'Unknown op'});
  } catch (e) {
    console.error('editor-upload', e.message);
    return res.status(e.status && e.status < 500 ? e.status : 502).json({error: e.message});
  }
};
