// MCP server for guide editors: everything the public server has, plus tools to PROPOSE changes.
// Endpoint: https://docs.ammstro.com/mcp/editor  (OAuth; GitHub collaborators with write access only)
// Proposals become pull requests. publish_change merges one; GitHub's `protect-main` ruleset decides
// whether this editor may merge without an approving review (repo admins and the Write role may bypass).
const {INDEX, READ_TOOLS, SERVER, INSTRUCTIONS, RpcError, makeHandler} = require('./_lib/mcp-core');
const {SITE, REPO, EDITOR_RESOURCE, seal, open, gh, editorPermission} = require('./_lib/auth');
const REVISION = require('../revision.json');

const TICKET_TTL = 60 * 60;

async function authenticate(req, res) {
  const m = (req.headers.authorization || '').match(/^Bearer\s+(.+)$/i);
  const tok = m && open('access', m[1]);
  if (!tok) {
    res.setHeader(
      'WWW-Authenticate',
      `Bearer resource_metadata="${SITE}/.well-known/oauth-protected-resource/mcp/editor", error="invalid_token"`,
    );
    res.status(401).json({error: 'invalid_token', error_description: 'Sign in with GitHub to use the editor tools'});
    return null;
  }
  return {gh: tok.gh, login: tok.login};
}

const cmpVersion = (a, b) => {
  const x = a.split('.').map(Number);
  const y = b.split('.').map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0);
  }
  return 0;
};

async function requireEditor(ctx) {
  const who = await editorPermission(ctx.gh); // checked on every write: removing a collaborator takes effect immediately
  if (!who.allowed) throw new RpcError(-32001, `${who.login} is no longer an editor of the guide`);
  return who;
}

async function previewFor(pr, token) {
  // Vercel posts a deployment status on the head commit; take the newest success.
  try {
    const statuses = await gh(`/repos/${REPO.owner}/${REPO.name}/commits/${pr.head.sha}/statuses`, token);
    const v = statuses.find((s) => /vercel/i.test(s.context) && s.target_url);
    const conv = statuses.find((s) => s.context === 'convert-revision');
    const checks = await gh(`/repos/${REPO.owner}/${REPO.name}/commits/${pr.head.sha}/check-runs`, token);
    const convert = checks.check_runs.find((c) => /convert/i.test(c.name));
    return {
      preview: v ? {state: v.state, url: v.target_url, description: v.description} : null,
      conversion: convert ? {status: convert.status, conclusion: convert.conclusion, url: convert.html_url} : conv || null,
    };
  } catch {
    return {preview: null, conversion: null};
  }
}

async function reviewState(pr, token) {
  const reviews = await gh(`/repos/${REPO.owner}/${REPO.name}/pulls/${pr.number}/reviews`, token);
  const last = reviews.filter((r) => r.state !== 'COMMENTED').pop();
  if (pr.merged_at) return 'published';
  if (pr.state === 'closed') return 'closed without publishing';
  if (!last) return 'awaiting owner review';
  return {APPROVED: 'approved — ready to merge', CHANGES_REQUESTED: 'changes requested'}[last.state] || last.state.toLowerCase();
}

const EDITOR_TOOLS = [
  {
    name: 'whoami',
    title: 'Check my editor access',
    description: 'Show which GitHub account you are signed in as and whether it may propose guide updates.',
    inputSchema: {type: 'object', properties: {}},
    annotations: {readOnlyHint: true, openWorldHint: false},
    run: async (_a, ctx) => {
      const who = await editorPermission(ctx.gh);
      return {
        github_login: who.login,
        repository_permission: who.permission,
        can_propose_updates: who.allowed,
        can_publish: who.allowed,
        note: 'Proposals become pull requests. Publish them with publish_change once the conversion check has passed and you have reviewed the preview.',
        current_revision: REVISION,
      };
    },
  },
  {
    name: 'start_revision_upload',
    title: 'Propose a new revision of the guide',
    description:
      'Start submitting a new revision of the AMMS user guide from its Word (.docx) source. Returns a private upload link ' +
      '(valid 60 minutes) that the user opens in a browser to upload the .docx and, optionally, the matching PDF. ' +
      'The upload opens a pull request; an automated job converts it to web pages and builds a preview. Nothing is live until ' +
      'the change is published (publish_change). Tell the user to open the link themselves and not to share it.',
    inputSchema: {
      type: 'object',
      properties: {
        revision: {type: 'string', pattern: '^\\d+(\\.\\d+){0,2}$', description: `New revision number, e.g. "1.2". Must be higher than the current ${REVISION.id}.`},
        summary: {type: 'string', minLength: 10, maxLength: 2000, description: 'What changed in this revision (shown to the approver).'},
        revision_date: {type: 'string', description: 'Revision date as printed in the document, DD/MM/YYYY. Defaults to today.'},
      },
      required: ['revision', 'summary'],
    },
    annotations: {readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false},
    run: async ({revision, summary, revision_date}, ctx) => {
      const who = await requireEditor(ctx);
      if (!/^\d+(\.\d+){0,2}$/.test(String(revision))) throw new RpcError(-32602, 'revision must look like 1.2');
      if (cmpVersion(revision, REVISION.id) <= 0) {
        throw new RpcError(-32602, `Revision ${revision} is not newer than the published ${REVISION.label}.`);
      }
      const d = new Date();
      const date = revision_date || `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
      const ticket = seal('upload', {gh: ctx.gh, login: who.login, rev: String(revision), date, summary: String(summary).slice(0, 2000)}, TICKET_TTL);
      return {
        upload_url: `${SITE}/editor/upload#t=${ticket}`,
        expires_in_minutes: TICKET_TTL / 60,
        revision: `Rev ${revision}`,
        next_steps: [
          'Open the upload link in a browser (it is tied to your GitHub account; do not share it).',
          'Choose the .docx (required) and the PDF export (optional; generated automatically if omitted).',
          'A pull request is opened; conversion and a preview take about 3–5 minutes.',
          'Use list_changes to follow it, review the preview, then publish_change to put it live.',
        ],
      };
    },
  },
  {
    name: 'list_changes',
    title: 'List proposed guide changes',
    description: 'List open (or recent) proposals with their review status, conversion result and preview link.',
    inputSchema: {
      type: 'object',
      properties: {state: {type: 'string', enum: ['open', 'closed', 'all'], default: 'open'}, mine_only: {type: 'boolean', default: false}},
    },
    annotations: {readOnlyHint: true, openWorldHint: false},
    run: async ({state = 'open', mine_only = false}, ctx) => {
      await requireEditor(ctx);
      let prs = await gh(`/repos/${REPO.owner}/${REPO.name}/pulls?state=${state}&per_page=20&sort=updated&direction=desc`, ctx.gh);
      if (mine_only) prs = prs.filter((p) => p.user.login.toLowerCase() === ctx.login.toLowerCase());
      const out = [];
      for (const pr of prs.slice(0, 10)) {
        const full = pr.merged_at === undefined ? await gh(`/repos/${REPO.owner}/${REPO.name}/pulls/${pr.number}`, ctx.gh) : pr;
        out.push({
          number: pr.number,
          title: pr.title,
          author: pr.user.login,
          status: await reviewState(full, ctx.gh),
          updated: pr.updated_at,
          url: pr.html_url,
          ...(await previewFor(pr, ctx.gh)),
        });
      }
      return {repository: `${REPO.owner}/${REPO.name}`, published_revision: REVISION.label, changes: out};
    },
  },
  {
    name: 'get_change',
    title: 'Get one proposed change',
    description: 'Details of a proposal: status, conversion summary, changed files, preview link and reviewer comments.',
    inputSchema: {type: 'object', properties: {number: {type: 'integer', minimum: 1}}, required: ['number']},
    annotations: {readOnlyHint: true, openWorldHint: false},
    run: async ({number}, ctx) => {
      await requireEditor(ctx);
      const pr = await gh(`/repos/${REPO.owner}/${REPO.name}/pulls/${number}`, ctx.gh);
      const comments = await gh(`/repos/${REPO.owner}/${REPO.name}/issues/${number}/comments?per_page=30`, ctx.gh);
      const reviews = await gh(`/repos/${REPO.owner}/${REPO.name}/pulls/${number}/reviews`, ctx.gh);
      return {
        number,
        title: pr.title,
        author: pr.user.login,
        status: await reviewState(pr, ctx.gh),
        url: pr.html_url,
        description: pr.body,
        files_changed: pr.changed_files,
        additions: pr.additions,
        deletions: pr.deletions,
        ...(await previewFor(pr, ctx.gh)),
        conversion_report: (comments.filter((c) => c.body.includes('<!-- convert-revision -->')).pop() || {}).body || null,
        reviews: reviews.map((r) => ({by: r.user.login, state: r.state, comment: r.body, at: r.submitted_at})),
        discussion: comments.filter((c) => !c.body.includes('<!-- convert-revision -->')).map((c) => ({by: c.user.login, comment: c.body, at: c.created_at})),
      };
    },
  },
  {
    name: 'publish_change',
    title: 'Publish a proposed change',
    description:
      'Merge a proposal into the live guide (docs.ammstro.com and both MCP servers update in about a minute). ' +
      'Refuses unless the conversion check has passed. Confirm with the user and make sure they have looked at the preview first.',
    inputSchema: {
      type: 'object',
      properties: {
        number: {type: 'integer', minimum: 1, description: 'Pull request number from list_changes'},
        note: {type: 'string', maxLength: 500, description: 'Optional publication note recorded on the merge commit'},
      },
      required: ['number'],
    },
    annotations: {readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false},
    run: async ({number, note}, ctx) => {
      const who = await requireEditor(ctx);
      const pr = await gh(`/repos/${REPO.owner}/${REPO.name}/pulls/${number}`, ctx.gh);
      if (pr.merged_at) return {number, status: 'already published', url: pr.html_url};
      if (pr.state !== 'open') throw new RpcError(-32602, `#${number} is closed and cannot be published.`);
      if (pr.base.ref !== 'main') throw new RpcError(-32602, `#${number} does not target main.`);
      const {conversion} = await previewFor(pr, ctx.gh);
      const touchesSource = (await gh(`/repos/${REPO.owner}/${REPO.name}/pulls/${number}/files?per_page=100`, ctx.gh)).some((f) => f.filename.startsWith('source/'));
      if (touchesSource && (!conversion || conversion.conclusion !== 'success')) {
        throw new RpcError(-32602, `Conversion for #${number} has not passed yet (${conversion ? conversion.status + '/' + (conversion.conclusion || 'pending') : 'not started'}). Wait for it, then try again.`);
      }
      try {
        const m = await gh(`/repos/${REPO.owner}/${REPO.name}/pulls/${number}/merge`, ctx.gh, {
          method: 'PUT',
          body: JSON.stringify({
            merge_method: 'merge',
            sha: pr.head.sha,
            commit_title: `Publish: ${pr.title} (#${number})`,
            commit_message: `Published by @${who.login} via the MCP editor.${note ? '\n\n' + note : ''}`,
          }),
        });
        return {number, status: 'published', merge_commit: m.sha, live_in: 'about 1–2 minutes', site: SITE, url: pr.html_url};
      } catch (e) {
        if (e.status === 405 || e.status === 403) {
          throw new RpcError(-32001, `GitHub refused to merge #${number}: ${e.message.replace(/^GitHub \d+: /, '')}. It may need the guide owner's approval.`);
        }
        if (e.status === 409) throw new RpcError(-32001, `#${number} changed while publishing; check list_changes and try again.`);
        throw e;
      }
    },
  },
];

module.exports = makeHandler({
  tools: [...READ_TOOLS, ...EDITOR_TOOLS],
  serverInfo: {...SERVER, name: 'ammstro-docs-editor', title: 'AMMS user guide (editor)'},
  instructions:
    INSTRUCTIONS +
    ' As a signed-in editor you can also propose a new revision with start_revision_upload, follow proposals with list_changes/get_change, ' +
    'and publish one with publish_change after the user has reviewed its preview. Always confirm with the user before publishing.',
  description: `MCP editor endpoint for the AMMS user guide (${EDITOR_RESOURCE}). Requires GitHub sign-in as a repository collaborator.`,
  authenticate,
});
