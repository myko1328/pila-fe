import type { Metadata } from "next";
import Link from "next/link";

import { changelogEntries } from "@/data/changelog";

import styles from "./changelog.module.css";

export const metadata: Metadata = {
  title: "Changelog",
  description: "See what changed in Pila, what shipped, and what the team is building next.",
};

export default function ChangelogPage() {
  const [latest, ...history] = changelogEntries;

  return (
    <main className={styles.page}>
      <nav className={styles.nav} aria-label="Primary navigation">
        <Link className={styles.brand} href="/" aria-label="Pila home">
          Pila
        </Link>
        <div className={styles.navLinks}>
          <Link href="/demo">Demo</Link>
          <Link href="/roadmap">Roadmap</Link>
        </div>
      </nav>

      <header className={styles.hero}>
        <p className={styles.eyebrow}>Product updates</p>
        <h1>Changelog</h1>
        <p>
          A dated record of what changed in Pila. The roadmap tracks the plan; this page records the
          work that actually shipped.
        </p>
      </header>

      {latest && (
        <article className={styles.latest} aria-labelledby="latest-update">
          <div className={styles.releaseMeta}>
            <span>Latest update</span>
            <time dateTime={latest.date}>{latest.displayDate}</time>
          </div>
          <p className={styles.sprint}>{latest.sprint}</p>
          <h2 id="latest-update">{latest.title}</h2>
          <p className={styles.summary}>{latest.summary}</p>
          <ul>
            {latest.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      )}

      <div className={styles.contentGrid}>
        <section className={styles.history} aria-labelledby="earlier-updates">
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>Release history</p>
            <h2 id="earlier-updates">Earlier updates</h2>
          </div>
          {history.map((entry) => (
            <article className={styles.entry} key={entry.date}>
              <div className={styles.entryMeta}>
                <time dateTime={entry.date}>{entry.displayDate}</time>
                <span>{entry.sprint}</span>
              </div>
              <h3>{entry.title}</h3>
              <p>{entry.summary}</p>
              <ul>
                {entry.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <aside className={styles.next} aria-labelledby="next-update">
          <p className={styles.eyebrow}>Up next</p>
          <span className={styles.featureId}>UI-015 · 3 points</span>
          <h2 id="next-update">Location and map links</h2>
          <p>
            Match the proof-of-concept address presentation and verify that every shop opens the
            correct encoded external map search.
          </p>
          <Link href="/roadmap">View the full sprint plan</Link>
        </aside>
      </div>

      <footer className={styles.footer}>
        <p>Updates are maintained with the source-controlled implementation plan.</p>
        <Link href="/">Return to Pila</Link>
      </footer>
    </main>
  );
}
