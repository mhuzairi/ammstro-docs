import React, {useEffect, useState} from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';

const CHUNK = 3 * 1024 * 1024;

async function uploadFile(file, ticket, onProgress) {
  const shas = [];
  for (let off = 0; off < file.size; off += CHUNK) {
    const part = file.slice(off, off + CHUNK);
    let r;
    for (let attempt = 0; attempt < 3; attempt++) {
      r = await fetch('/api/editor-upload?op=chunk', {
        method: 'POST',
        headers: {'Content-Type': 'application/octet-stream', 'X-Upload-Ticket': ticket},
        body: part,
      });
      if (r.ok || r.status < 500) break;
    }
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || `Upload failed (${r.status})`);
    shas.push(d.sha);
    onProgress(Math.min(off + CHUNK, file.size));
  }
  return shas;
}

export default function Upload() {
  const [ticket, setTicket] = useState(null);
  const [docx, setDocx] = useState(null);
  const [pdf, setPdf] = useState(null);
  const [state, setState] = useState({phase: 'idle'});

  useEffect(() => {
    const m = window.location.hash.match(/t=([A-Za-z0-9_-]+)/);
    if (m) setTicket(m[1]);
  }, []);

  async function submit(e) {
    e.preventDefault();
    if (!docx) return;
    const total = docx.size + (pdf ? pdf.size : 0);
    let done = 0;
    try {
      setState({phase: 'uploading', pct: 0});
      const docxShas = await uploadFile(docx, ticket, (n) => setState({phase: 'uploading', pct: Math.round((n / total) * 100)}));
      done = docx.size;
      const pdfShas = pdf ? await uploadFile(pdf, ticket, (n) => setState({phase: 'uploading', pct: Math.round(((done + n) / total) * 100)})) : null;
      setState({phase: 'finalizing'});
      const r = await fetch('/api/editor-upload?op=finalize', {
        method: 'POST',
        headers: {'Content-Type': 'application/json', 'X-Upload-Ticket': ticket},
        body: JSON.stringify({docx: docxShas, pdf: pdfShas}),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || `Submission failed (${r.status})`);
      setState({phase: 'done', ...d});
      window.history.replaceState(null, '', window.location.pathname); // drop the ticket from the address bar
    } catch (err) {
      setState({phase: 'error', message: err.message});
    }
  }

  const busy = state.phase === 'uploading' || state.phase === 'finalizing';
  return (
    <Layout title="Upload a revision" description="Submit a new revision of the AMMS user guide for review.">
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="container margin-vert--xl" style={{maxWidth: 640}}>
        <h1>Submit a new revision</h1>
        {!ticket && (
          <div className="alert alert--warning">
            This page needs a private upload link. Ask your AI assistant (connected to <code>docs.ammstro.com/mcp/editor</code>) to
            <em> start a revision upload</em>, then open the link it gives you.
          </div>
        )}
        {ticket && state.phase !== 'done' && (
          <form onSubmit={submit}>
            <p>
              Your upload opens a <strong>pull request</strong>. The guide is converted automatically and a preview is built; nothing is
              published until the guide owner approves it.
            </p>
            <label style={{display: 'block', marginBottom: '1rem'}}>
              <strong>Word source (.docx)</strong> — required
              <br />
              <input type="file" accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" disabled={busy}
                onChange={(e) => setDocx(e.target.files[0] || null)} />
            </label>
            <label style={{display: 'block', marginBottom: '1.5rem'}}>
              <strong>PDF export (.pdf)</strong> — optional, generated from the Word file if omitted
              <br />
              <input type="file" accept=".pdf,application/pdf" disabled={busy} onChange={(e) => setPdf(e.target.files[0] || null)} />
            </label>
            <button className="button button--primary button--lg" type="submit" disabled={!docx || busy}>
              {state.phase === 'uploading' ? `Uploading… ${state.pct}%` : state.phase === 'finalizing' ? 'Opening pull request…' : 'Submit for review'}
            </button>
            {state.phase === 'error' && (
              <div className="alert alert--danger margin-top--md">{state.message}</div>
            )}
          </form>
        )}
        {state.phase === 'done' && (
          <div className="alert alert--success">
            <p>
              <strong>{state.revision}</strong> was submitted as pull request <strong>#{state.number}</strong>.
            </p>
            <p>
              Conversion and the preview take a few minutes. Follow it here:{' '}
              <a href={state.pull_request} target="_blank" rel="noopener noreferrer">{state.pull_request}</a>, or ask your AI assistant to
              <em> list changes</em>.
            </p>
          </div>
        )}
      </main>
    </Layout>
  );
}
