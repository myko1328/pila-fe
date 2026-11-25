import type { Metadata } from "next";
import Link from "next/link";

import styles from "./demo.module.css";

const themeRoles = [
  { className: styles.backgroundSwatch, label: "Background" },
  { className: styles.surfaceSwatch, label: "Surface" },
  { className: styles.accentSwatch, label: "Primary cyan" },
  { className: styles.successSwatch, label: "Success" },
  { className: styles.warningSwatch, label: "Warning" },
] as const;

export const metadata: Metadata = {
  title: "Local demo",
  description: "The in-code reproduction surface for the Pila proof of concept.",
};

export default function DemoPage() {
  return (
    <main className={styles.page}>
      <div className={styles.frame}>
        <nav className={styles.nav} aria-label="Demo navigation">
          <Link className={styles.backLink} href="/">
            Back to product
          </Link>
          <Link className={styles.roadmapLink} href="/roadmap">
            Roadmap
          </Link>
        </nav>

        <header className={styles.header}>
          <div>
            <p className={`${styles.logo} pila-type-logo`}>Pila</p>
            <p className={styles.tagline}>Find a service, check the line, take a number.</p>
          </div>
          <p className={`${styles.demoBadge} pila-type-meta`}>
            <span aria-hidden="true" />
            Demo · this tab only
          </p>
        </header>

        <section className={styles.controlPreview} aria-label="Planned demo controls">
          <fieldset className={styles.segmented} aria-label="Language preview">
            <span>English</span>
            <span data-active="true">Bisaya</span>
          </fieldset>
          <fieldset className={`${styles.segmented} ${styles.roleTabs}`} aria-label="Role preview">
            <span data-active="true">I&apos;m a customer</span>
            <span>I own a shop</span>
          </fieldset>
        </section>

        <section className={styles.previewPanel} aria-labelledby="demo-heading">
          <p className={`${styles.eyebrow} pila-type-label`}>Local proof-of-concept reproduction</p>
          <h1 className="pila-type-section" id="demo-heading">
            The Pila demo starts here.
          </h1>
          <p className={styles.intro}>
            This is the dedicated Next.js page where the linked Claude artifact will be reproduced
            feature by feature. Its exact colors and type hierarchy are now active; responsive
            framing, controls, and mock interactions arrive in the remaining UI sprint.
          </p>

          <section className={styles.typeSpecimen} aria-labelledby="type-specimen-heading">
            <div className={styles.sampleHeading}>
              <h2 className="pila-type-card-title" id="type-specimen-heading">
                Sample Gupitan Express
              </h2>
              <span className={`${styles.sampleTag} pila-type-tag`}>Sample</span>
            </div>
            <p className={styles.samplePrice}>Haircut · ₱100 · 20 min</p>
            <dl className={styles.sampleStats}>
              <div>
                <dt className="pila-type-label">Waiting</dt>
                <dd className="pila-type-stat">1</dd>
              </div>
              <div>
                <dt className="pila-type-label">Est. wait</dt>
                <dd className="pila-type-stat">25m</dd>
              </div>
              <div>
                <dt className="pila-type-label">Spots left</dt>
                <dd className="pila-type-stat">5</dd>
              </div>
            </dl>
            <p className={`${styles.sampleHelper} pila-type-helper`}>
              Helper copy stays readable without competing with queue statistics.
            </p>
          </section>

          <ul className={styles.palette} aria-label="Implemented theme roles">
            {themeRoles.map((role) => (
              <li key={role.label}>
                <span className={role.className} aria-hidden="true" />
                {role.label}
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <a
              className={styles.primaryAction}
              href="https://claude.ai/artifact/QzSmBKWsZF24QUdQvNm4VZ"
              target="_blank"
              rel="noreferrer"
            >
              Open original reference
            </a>
            <Link className={styles.secondaryAction} href="/roadmap">
              View implementation plan
            </Link>
          </div>
        </section>

        <footer className={styles.footer}>
          <strong>Implemented:</strong> exact theme and typography tokens
          <span>Next: responsive application frame</span>
        </footer>
      </div>
    </main>
  );
}
