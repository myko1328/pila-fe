"use client";

import { useTranslation } from "react-i18next";

import type { DemoLocale } from "../_i18n/resources";
import styles from "./language-selector.module.css";

const languages: ReadonlyArray<{
  code: DemoLocale;
  labelKey: "language.english" | "language.bisaya";
}> = [
  { code: "en", labelKey: "language.english" },
  { code: "ceb", labelKey: "language.bisaya" },
];

export function LanguageSelector() {
  const { i18n, t } = useTranslation();
  const currentLanguage = i18n.language;

  const selectLanguage = (locale: DemoLocale) => {
    void i18n.changeLanguage(locale);
  };

  return (
    <fieldset
      aria-label={t("language.selectorLabel")}
      className={styles.selector}
      data-testid="pila-language-selector"
    >
      {languages.map((language) => (
        <button
          aria-pressed={currentLanguage === language.code}
          key={language.code}
          lang={language.code}
          onClick={() => selectLanguage(language.code)}
          type="button"
        >
          {t(language.labelKey)}
        </button>
      ))}
    </fieldset>
  );
}
