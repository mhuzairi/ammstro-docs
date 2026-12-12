// Minimal stateless OAuth 2.1 authorization server for the MCP editor endpoint.
// It delegates the actual login to GitHub and only lets repo collaborators (write+) through.
//   /.well-known/oauth-protected-resource[/mcp/editor]  -> ?step=resource-metadata
//   /.well-known/oauth-authorization-server              -> ?step=as-metadata
//   /oauth/register   (Dynamic Client Registration)      -> ?step=register
//   /oauth/authorize                                     -> ?step=authorize
//   /oauth/callback   (GitHub redirects here)            -> ?step=callback
//   /oauth/token                                         -> ?step=token
const crypto = require('node:crypto');
const {SITE, EDITOR_RESOURCE, seal, open, editorPermission} = require('./_lib/auth');

const ACCESS_TTL = 60 * 60; // 1 h
const REFRESH_TTL = 30 * 24 * 60 * 60; // 30 days
const GH_SCOPE = 'public_repo read:user';

const json = (res, code, obj) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Access-Control-Allow-Origin', '*');
  return res.status(code).json(obj);
};
const oauthError = (res, code, error, description) => json(res, code, {error, error_description: description});

function page(res, code, title, message) {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(code).send(`<!doctype html><meta name=viewport content="width=device-width,initial-scale=1">
<title>${title}</title><body style="font-family:system-ui;max-width:560px;margin:15vh auto;padding:0 1rem;line-height:1.5">
<h1 style="font-size:1.4rem">${title}</h1><p>${message}</p><p><a href="${SITE}">docs.ammstro.com</a></p></body>`);
}

function validRedirect(u) {
  try {
    const x = new URL(u);
    return x.protocol === 'https:' || ['localhost', '127.0.0.1', '[::1]'].includes(x.hostname);
  } catch {
    return false;
  }
}

async function readForm(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
  const raw = typeof req.body === 'string' ? req.body : Buffer.isBuffer(req.body) ? req.body.toString() : '';
  if ((req.headers['content-type'] || '').includes('json')) {
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }
  return Object.fromEntries(new URLSearchParams(raw));
}

async function exchangeWithGitHub(params) {
  const r = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: {Accept: 'application/json', 'Content-Type': 'application/json'},
    body: JSON.stringify({client_id: process.env.GITHUB_CLIENT_ID, client_secret: process.env.GITHUB_CLIENT_SECRET, ...params}),
  });
  const d = await r.json();
  if (!d.access_token) throw new Error(d.error_description || d.error || 'GitHub token exchange failed');
  return d; // access_token, refresh_token?, expires_in?
}

function issueTokens(res, {gh, ghr, login, cid}) {
  return json(res, 200, {
    access_token: seal('access', {gh, login, cid}, ACCESS_TTL),
    token_type: 'Bearer',
    expires_in: ACCESS_TTL,
    refresh_token: seal('refresh', {gh, ghr, login, cid}, REFRESH_TTL),
    scope: 'docs:propose',
  });
}

module.exports = async function handler(req, res) {
  const step = req.query.step;
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Mcp-Protocol-Version');
    return res.status(204).end();
  }

  try {
    switch (step) {
      case 'resource-metadata':
        return json(res, 200, {
          resource: EDITOR_RESOURCE,
          authorization_servers: [SITE],
          bearer_methods_supported: ['header'],
          scopes_supported: ['docs:propose'],
          resource_name: 'AMMS user guide — editor',
          resource_documentation: `${SITE}/mcp-server`,
        });

      case 'as-metadata':
        return json(res, 200, {
          issuer: SITE,
          authorization_endpoint: `${SITE}/oauth/authorize`,
          token_endpoint: `${SITE}/oauth/token`,
          registration_endpoint: `${SITE}/oauth/register`,
          response_types_supported: ['code'],
          grant_types_supported: ['authorization_code', 'refresh_token'],
          code_challenge_methods_supported: ['S256'],
          token_endpoint_auth_methods_supported: ['none'],
          scopes_supported: ['docs:propose'],
          service_documentation: `${SITE}/mcp-server`,
        });

      case 'register': {
        if (req.method !== 'POST') return oauthError(res, 405, 'invalid_request', 'POST required');
        const b = await readForm(req);
        const uris = Array.isArray(b.redirect_uris) ? b.redirect_uris : [];
        if (!uris.length || !uris.every(validRedirect)) {
          return oauthError(res, 400, 'invalid_redirect_uri', 'redirect_uris must be https (or localhost) URLs');
        }
        const name = String(b.client_name || 'MCP client').slice(0, 100);
        // Stateless: the client_id itself carries the registered redirect URIs, sealed.
        const client_id = seal('client', {ru: uris, n: name});
        return json(res, 201, {
          client_id,
          client_id_issued_at: Math.floor(Date.now() / 1000),
          client_name: name,
          redirect_uris: uris,
          grant_types: ['authorization_code', 'refresh_token'],
          response_types: ['code'],
          token_endpoint_auth_method: 'none',
        });
      }

      case 'authorize': {
        const q = req.query;
        const client = open('client', q.client_id);
        if (!client) return page(res, 400, 'Unknown client', 'This connection request has an invalid client id. Remove and re-add the connector.');
        if (!client.ru.includes(q.redirect_uri)) return page(res, 400, 'Invalid redirect', 'The redirect URI was not registered by this client.');
        const back = new URL(q.redirect_uri);
        if (q.response_type !== 'code' || !q.code_challenge || (q.code_challenge_method && q.code_challenge_method !== 'S256')) {
          back.searchParams.set('error', 'invalid_request');
          back.searchParams.set('error_description', 'response_type=code with S256 PKCE is required');
          if (q.state) back.searchParams.set('state', q.state);
          return res.redirect(302, back.toString());
        }
        const ghState = seal('flow', {cid: q.client_id, ru: q.redirect_uri, st: q.state || null, cc: q.code_challenge}, 10 * 60);
        const url = new URL('https://github.com/login/oauth/authorize');
        url.searchParams.set('client_id', process.env.GITHUB_CLIENT_ID);
        url.searchParams.set('redirect_uri', `${SITE}/oauth/callback`);
        url.searchParams.set('scope', GH_SCOPE);
        url.searchParams.set('state', ghState);
        url.searchParams.set('allow_signup', 'false');
        return res.redirect(302, url.toString());
      }

      case 'callback': {
        const flow = open('flow', req.query.state);
        if (!flow) return page(res, 400, 'Sign-in expired', 'Please start the connection again from your AI assistant.');
        const back = new URL(flow.ru);
        if (flow.st) back.searchParams.set('state', flow.st);
        if (req.query.error) {
          back.searchParams.set('error', 'access_denied');
          return res.redirect(302, back.toString());
        }
        const t = await exchangeWithGitHub({code: req.query.code, redirect_uri: `${SITE}/oauth/callback`});
        const who = await editorPermission(t.access_token);
        if (!who.allowed) {
          return page(
            res,
            403,
            'Not an editor',
            `GitHub account <b>${who.login}</b> is not an editor of the AMMS user guide. Ask the guide owner to add you as a collaborator on <code>mhuzairi/ammstro-docs</code>. The public, read-only server at <code>${SITE}/mcp</code> needs no sign-in.`,
          );
        }
        const code = seal('code', {gh: t.access_token, ghr: t.refresh_token || null, login: who.login, cid: flow.cid, ru: flow.ru, cc: flow.cc}, 5 * 60);
        back.searchParams.set('code', code);
        return res.redirect(302, back.toString());
      }

      case 'token': {
        if (req.method !== 'POST') return oauthError(res, 405, 'invalid_request', 'POST required');
        const b = await readForm(req);
        if (b.grant_type === 'authorization_code') {
          const c = open('code', b.code);
          if (!c) return oauthError(res, 400, 'invalid_grant', 'Code is invalid or expired');
          if (b.redirect_uri && b.redirect_uri !== c.ru) return oauthError(res, 400, 'invalid_grant', 'redirect_uri mismatch');
          if (b.client_id && b.client_id !== c.cid) return oauthError(res, 400, 'invalid_grant', 'client_id mismatch');
          const challenge = crypto.createHash('sha256').update(String(b.code_verifier || '')).digest('base64url');
          if (challenge !== c.cc) return oauthError(res, 400, 'invalid_grant', 'PKCE verification failed');
          return issueTokens(res, {gh: c.gh, ghr: c.ghr, login: c.login, cid: c.cid});
        }
        if (b.grant_type === 'refresh_token') {
          const r = open('refresh', b.refresh_token);
          if (!r) return oauthError(res, 400, 'invalid_grant', 'Refresh token is invalid or expired');
          let gh = r.gh;
          let ghr = r.ghr;
          if (ghr) {
            const t = await exchangeWithGitHub({grant_type: 'refresh_token', refresh_token: ghr});
            gh = t.access_token;
            ghr = t.refresh_token || ghr;
          }
          const who = await editorPermission(gh); // re-check: removed collaborators lose access
          if (!who.allowed) return oauthError(res, 400, 'invalid_grant', 'No longer an editor of the guide');
          return issueTokens(res, {gh, ghr, login: who.login, cid: r.cid});
        }
        return oauthError(res, 400, 'unsupported_grant_type', 'Use authorization_code or refresh_token');
      }

      default:
        return oauthError(res, 404, 'invalid_request', 'Unknown OAuth endpoint');
    }
  } catch (e) {
    console.error('oauth error', step, e.message);
    if (step === 'callback' || step === 'authorize') return page(res, 500, 'Sign-in failed', 'Something went wrong while signing in. Please try again.');
    return oauthError(res, 500, 'server_error', 'Unexpected error');
  }
};
