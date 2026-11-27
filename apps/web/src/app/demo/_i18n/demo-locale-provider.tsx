"use client";

import { createInstance } from "i18next";
import type { ReactNode } from "react";
import { useState } from "react";
import { I18nextProvider, initReactI18next } from "react-i18next";

import { defaultDemoLocale, demoResources } from "./resources";

type DemoLocaleProviderProps = Readonly<{
  children: ReactNode;
}>;

export function DemoLocaleProvider({ children }: DemoLocaleProviderProps) {
  const [demoI18n] = useState(() => {
    const instance = createInstance();

    void instance.use(initReactI18next).init({
      fallbackLng: "en",
      initAsync: false,
      interpolation: { escapeValue: false },
      lng: defaultDemoLocale,
      resources: demoResources,
      supportedLngs: Object.keys(demoResources),
    });

    return instance;
  });

  return <I18nextProvider i18n={demoI18n}>{children}</I18nextProvider>;
}
