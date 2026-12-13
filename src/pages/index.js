import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import manifest from '@site/src/data/manifest.json';
import styles from './index.module.css';
import revision from '@site/revision.json';

const {roles, groups} = manifest;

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
  const sel = active === null ? null : roles[active];
  return (
    <Layout title="AMMS user guide" description="AMMSTRO AMMS user guide: staff procedures, learning paths and training examples.">
      <header className={styles.hero}>
        <div className="container">
          <p className={styles.eyebrow}>AMMS user guide · Revision {revision.id}</p>
          <h1 className={styles.title}>Learn AMMS by the work you do</h1>
          <p className={styles.lead}>
            Step-by-step procedures for every AMMS workflow, from first sign-in and aircraft Phase-In to Work Package
            release, Tech Records closure and recovery. Choose a journey or find your role.
          </p>
          <div className={styles.ctas}>
            <Link className="button button--primary button--lg" to="/guide/start-here">Start Here</Link>
            <Link className="button button--secondary button--lg" to="/guide/reference/learning-paths-by-responsibility">Learning paths by responsibility</Link>
          </div>
        </div>
      </header>

      <main className="container">
        <section className={styles.section}>
          <h2>Choose a journey</h2>
          <div className={styles.refs}>
            <Link className={styles.refCard} to="/guide/start-here#onboard-an-aircraft"><strong>Onboard an aircraft</strong></Link>
            <Link className={styles.refCard} to="/guide/start-here#run-daily-operations-and-maintenance"><strong>Run daily operations and maintenance</strong></Link>
            <Link className={styles.refCard} to="/guide/start-here#set-up-or-administer-amms"><strong>Set up or administer AMMS</strong></Link>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Learning paths by responsibility</h2>
          <p className={styles.muted}>A learning path does not grant any account permission.</p>
          <div className={styles.roles}>
            {roles.map((r, i) => (
              <button key={r.role} type="button"
                className={`${styles.role} ${active === i ? styles.roleActive : ''}`}
                aria-pressed={active === i}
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
                {sel.primary.map((n) => <ChapterChip key={n} num={n} />)}
              </div>
              <p className={styles.label}>Handoffs to understand</p>
              <p>{sel.handoffs}</p>
            </div>
          )}
        </section>

        <section className={styles.section}>
          <h2>All chapters</h2>
          <div className={styles.phases}>
            {groups.map((group) => (
              <div key={group.title} className={styles.phase}>
                <h3>{group.title}</h3>
                <ul className={styles.chapterList}>
                  {group.chapters.map((n) => (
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
