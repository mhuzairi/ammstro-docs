import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import manifest from '@site/src/data/manifest.json';
import styles from './index.module.css';
import revision from '@site/revision.json';

// From "Learning paths by responsibility". Everyone starts with chapters 1-2.
const ROLES = [
  {role: 'Organization administrator', primary: [1, 2], handoffs: 'Role/scope checks for each functional path; Platform Owner separation in 24'},
  {role: 'Phase-In and AMP Engineering', primary: [3, 4, 5, 6, 7, 8, 22], handoffs: 'Accepted baseline/currentness in 9-10; instruction/resource use in 11-16'},
  {role: 'Directive Engineering and approvers', primary: [7, 17, 22], handoffs: 'Requirement/evidence acceptance in 15-16; specialist instruction sources in 18-20'},
  {role: 'Line author and MOC', primary: [9, 10, 19], handoffs: 'Readiness in 8; planning handoff in 11; operational versus maintenance findings in 13'},
  {role: 'Planner', primary: [10, 11, 16, 23], handoffs: 'Controlled source in 4-8; PPC, execution and supply in 12-15, 21'},
  {role: 'Production Control', primary: [11, 12, 13, 14, 15, 16, 21], handoffs: 'Current eligibility in 10; Engineering finding routes in 18-20'},
  {role: 'Line execution', primary: [12, 13, 19], handoffs: 'Actual Task Cards/resources in 5-6; SCM custody in 21; Records acceptance in 15-16'},
  {role: 'MRO coordinator and returned-work recorder', primary: [12, 14, 15, 16], handoffs: 'Controlled instructions/resources in 5-6; finding/Engineering routes in 18-20'},
  {role: 'Tech Records and independent reviewers', primary: [7, 8, 14, 15, 16, 17, 18, 23], handoffs: 'Accepted AJL/counter source in 9; execution/supply evidence in 13, 19-21'},
  {role: 'Component or Structural Engineering', primary: [17, 18, 19, 20, 22], handoffs: 'Source finding/handoff in 13, 19; accepted follow-up in 15-16'},
  {role: 'SCM and warehouse', primary: [6, 12, 21], handoffs: 'Exact WP demand in 11; use/return and closure handoffs in 13-16'},
  {role: 'Auditor or compliance reader', primary: [2, 16, 23], handoffs: 'Source/approval chains in 3-8, 17-22; retained recovery evidence in 24'},
  {role: 'Platform Owner and recovery operator', primary: [24], handoffs: 'Organization authority boundary in 1; post-recovery business checks'},
];

const PHASES = [
  {name: 'Start here', note: 'Everyone reads these first', range: [1, 2]},
  {name: 'Establish the baseline', note: 'New deployments, before operating workflows', range: [3, 8]},
  {name: 'Operate and maintain', note: 'The normal operating and maintenance cycle', range: [9, 16]},
  {name: 'Specialist work and administration', note: 'Engineering, components, stores, reports, recovery', range: [17, 24]},
];

const chapters = Object.fromEntries(manifest.chapters.map((c) => [c.num, c]));
const topicCount = (num) => manifest.topics.filter((t) => t.chapter === num).length;

function ChapterChip({num}) {
  const c = chapters[num];
  return (
    <Link className={styles.chip} to={c.path} title={c.title}>
      <span className={styles.chipNum}>{num}</span> {c.title}
    </Link>
  );
}

export default function Home() {
  const [active, setActive] = useState(null);
  const sel = active === null ? null : ROLES[active];
  return (
    <Layout title="AMMS user guide" description="AMMSTRO AMMS user guide: staff procedures, learning paths and training examples.">
      <header className={styles.hero}>
        <div className="container">
          <p className={styles.eyebrow}>AMMS user guide · Revision {revision.id}</p>
          <h1 className={styles.title}>Learn AMMS by the work you do</h1>
          <p className={styles.lead}>
            Step-by-step procedures for every AMMS workflow, from first sign-in and aircraft Phase-In to Work Package
            release, Tech Records closure and recovery. Pick your role to see where to start.
          </p>
          <div className={styles.ctas}>
            <Link className="button button--primary button--lg" to="/guide/reference/how-to-use-this-guide">How to use this guide</Link>
            <Link className="button button--secondary button--lg" to="/guide/administration-and-access">Start with chapter 1</Link>
          </div>
        </div>
      </header>

      <main className="container">
        <section className={styles.section}>
          <h2>Choose your learning path</h2>
          <p className={styles.muted}>Everyone starts with chapters 1–2. A learning path does not grant any account permission.</p>
          <div className={styles.roles}>
            {ROLES.map((r, i) => (
              <button key={r.role} type="button"
                className={`${styles.role} ${active === i ? styles.roleActive : ''}`}
                onClick={() => setActive(active === i ? null : i)}>
                {r.role}
              </button>
            ))}
          </div>
          {sel && (
            <div className={styles.path}>
              <h3>{sel.role}</h3>
              <p className={styles.label}>Primary chapters</p>
              <div className={styles.chips}>
                {[...new Set([1, 2, ...sel.primary])].map((n) => <ChapterChip key={n} num={n} />)}
              </div>
              <p className={styles.label}>Handoffs to understand</p>
              <p>{sel.handoffs}</p>
            </div>
          )}
        </section>

        <section className={styles.section}>
          <h2>All chapters</h2>
          <div className={styles.phases}>
            {PHASES.map((p) => (
              <div key={p.name} className={styles.phase}>
                <h3>{p.name}</h3>
                <p className={styles.muted}>{p.note}</p>
                <ul className={styles.chapterList}>
                  {Array.from({length: p.range[1] - p.range[0] + 1}, (_, k) => p.range[0] + k).map((n) => (
                    <li key={n}>
                      <Link to={chapters[n].path}>
                        <span className={styles.num}>{n}</span>
                        <span>{chapters[n].title}</span>
                        <span className={styles.count}>{topicCount(n)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.refs}`}>
          <Link className={styles.refCard} to="/guide/reference/glossary">
            <strong>Glossary</strong><span>AJL, LDND, BCLH, PPC, DDL and every other term used in the guide.</span>
          </Link>
          <Link className={styles.refCard} to="/guide/reference/common-problems-and-safe-recovery">
            <strong>Common problems</strong><span>What you see, what to check and the safe next action.</span>
          </Link>
          <Link className={styles.refCard} to="/guide/reference/shared-state-and-evidence-concepts">
            <strong>State and evidence</strong><span>Draft, submission, approval, acceptance and closure explained.</span>
          </Link>
        </section>
      </main>
    </Layout>
  );
}
