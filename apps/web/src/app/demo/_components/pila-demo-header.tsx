"use client";

import { useTranslation } from "react-i18next";

import { LanguageSelector } from "./language-selector";
import styles from "./pila-demo-header.module.css";

export function PilaDemoHeader() {
  const { t } = useTranslation();

  return (
    <header className={styles.header} data-testid="pila-demo-header">
      <div className={styles.brand} data-testid="pila-demo-brand">
        <p className={`${styles.logo} pila-type-logo`}>Pila</p>
        <p className={styles.tagline}>{t("header.tagline")}</p>
      </div>

      <div className={styles.tools}>
        <p
          aria-label={t("header.statusLabel")}
          className={`${styles.demoBadge} pila-type-meta`}
          data-testid="pila-demo-status"
          role="status"
        >
          <span className={styles.statusDot} aria-hidden="true" />
          {t("header.status")}
        </p>
        <LanguageSelector />
      </div>
    </header>
  );
}
