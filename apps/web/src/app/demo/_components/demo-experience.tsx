"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";

import { DemoLocaleProvider } from "../_i18n/demo-locale-provider";
import styles from "../demo.module.css";
import { PilaDemoHeader } from "./pila-demo-header";

const themeRoles = [
  { className: styles.backgroundSwatch, labelKey: "palette.background" },
  { className: styles.surfaceSwatch, labelKey: "palette.surface" },
  { className: styles.accentSwatch, labelKey: "palette.primary" },
  { className: styles.successSwatch, labelKey: "palette.success" },
  { className: styles.warningSwatch, labelKey: "palette.warning" },
] as const;

function LocalizedDemoExperience() {
  const { i18n, t } = useTranslation();
  const language = i18n.language;

  return (
    <main className={styles.page} lang={language}>
      <div className={styles.frame} data-testid="pila-demo-frame">
        <PilaDemoHeader />

        <section className={styles.controlPreview} aria-label={t("roles.ariaLabel")}>
          <fieldset className={`${styles.segmented} ${styles.roleTabs}`}>
            <span data-active="true">{t("roles.customer")}</span>
            <span>{t("roles.merchant")}</span>
          </fieldset>
        </section>

        <section className={styles.previewPanel} aria-labelledby="demo-heading">
          <p className={`${styles.eyebrow} pila-type-label`}>{t("demo.eyebrow")}</p>
          <h1 className="pila-type-section" id="demo-heading">
            {t("demo.heading")}
          </h1>
          <p className={styles.intro}>{t("demo.intro")}</p>

          <section className={styles.typeSpecimen} aria-labelledby="type-specimen-heading">
            <div className={styles.sampleHeading}>
              <h2 className="pila-type-card-title" id="type-specimen-heading">
                {t("shop.name")}
              </h2>
              <span className={`${styles.sampleTag} pila-type-tag`}>{t("shop.sample")}</span>
            </div>
            <p className={styles.samplePrice}>{t("shop.price")}</p>
            <dl className={styles.sampleStats}>
              <div>
                <dt className="pila-type-label">{t("shop.stats.waiting")}</dt>
                <dd className="pila-type-stat">{t("shop.stats.waitingValue")}</dd>
              </div>
              <div>
                <dt className="pila-type-label">{t("shop.stats.estimate")}</dt>
                <dd className="pila-type-stat">{t("shop.stats.estimateValue")}</dd>
              </div>
              <div>
                <dt className="pila-type-label">{t("shop.stats.spots")}</dt>
                <dd className="pila-type-stat">{t("shop.stats.spotsValue")}</dd>
              </div>
            </dl>
            <p className={`${styles.sampleHelper} pila-type-helper`}>{t("shop.helper")}</p>
          </section>

          <ul className={styles.palette} aria-label={t("palette.ariaLabel")}>
            {themeRoles.map((role) => (
              <li key={role.labelKey}>
                <span className={role.className} aria-hidden="true" />
                {t(role.labelKey)}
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
              {t("actions.originalReference")}
            </a>
            <Link className={styles.secondaryAction} href="/roadmap">
              {t("actions.roadmap")}
            </Link>
          </div>
        </section>

        <footer className={styles.footer}>
          <strong>{t("footer.implemented")}</strong> {t("footer.summary")}
          <span>{t("footer.next")}</span>
        </footer>
      </div>
    </main>
  );
}

export function DemoExperience() {
  return (
    <DemoLocaleProvider>
      <LocalizedDemoExperience />
    </DemoLocaleProvider>
  );
}
