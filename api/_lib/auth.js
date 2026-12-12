// Stateless sealing for OAuth artefacts (client ids, codes, tokens, upload tickets).
// AES-256-GCM with a key derived from GITHUB_CLIENT_SECRET, so the only secret to manage is that one.
const crypto = require('node:crypto');

const SITE = 'https://docs.ammstro.com';
const REPO = {owner: 'mhuzairi', name: 'ammstro-docs'};
const EDITOR_RESOURCE = `${SITE}/mcp/editor`;

function key() {
  const secret = process.env.GITHUB_CLIENT_SECRET;
  if (!secret) throw new Error('GITHUB_CLIENT_SECRET is not configured');
  return Buffer.from(crypto.hkdfSync('sha256', secret, 'ammstro-docs', 'oauth-seal-v1', 32));
}

// kind is bound into the ciphertext so a code can't be replayed as a token, etc.
function seal(kind, payload, ttlSeconds) {
  const body = {...payload, k: kind};
  if (ttlSeconds) body.exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', key(), iv);
  c.setAAD(Buffer.from(kind));
  const enc = Buffer.concat([c.update(JSON.stringify(body), 'utf8'), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), enc]).toString('base64url');
}

function open(kind, token) {
  try {
    const buf = Buffer.from(String(token || ''), 'base64url');
    if (buf.length < 29) return null;
    const d = crypto.createDecipheriv('aes-256-gcm', key(), buf.subarray(0, 12));
    d.setAAD(Buffer.from(kind));
    d.setAuthTag(buf.subarray(12, 28));
    const body = JSON.parse(Buffer.concat([d.update(buf.subarray(28)), d.final()]).toString('utf8'));
    if (body.k !== kind) return null;
    if (body.exp && body.exp < Date.now() / 1000) return null;
    return body;
  } catch {
    return null;
  }
}

async function gh(path, token, init = {}) {
  const r = await fetch(path.startsWith('http') ? path : `https://api.github.com${path}`, {
    ...init,
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'ammstro-docs-editor',
      ...(token ? {Authorization: `Bearer ${token}`} : {}),
      ...(init.body && typeof init.body === 'string' ? {'Content-Type': 'application/json'} : {}),
      ...(init.headers || {}),
    },
  });
  const text = await r.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!r.ok) {
    const msg = (data && data.message) || text || r.statusText;
    const err = new Error(`GitHub ${r.status}: ${msg}`);
    err.status = r.status;
    throw err;
  }
  return data;
}

// Editors = repo collaborators with write, maintain or admin permission. GitHub is the source of truth.
async function editorPermission(token) {
  const me = await gh('/user', token);
  let permission = 'none';
  try {
    const p = await gh(`/repos/${REPO.owner}/${REPO.name}/collaborators/${me.login}/permission`, token);
    permission = p.permission; // admin | maintain | write | triage | read | none
  } catch (e) {
    if (e.status !== 403 && e.status !== 404) throw e;
  }
  return {login: me.login, name: me.name || me.login, permission, allowed: ['admin', 'maintain', 'write'].includes(permission)};
}

module.exports = {SITE, REPO, EDITOR_RESOURCE, seal, open, gh, editorPermission};
