"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";

import {
  type DemoRole,
  DemoStateProvider,
  formatClockTime,
  formatPeso,
  localizeService,
  resolveDemoLocale,
  selectCustomerShop,
  selectMerchantShop,
  selectScheduleForShop,
  selectService,
  selectShopQueueMetrics,
  useDemoState,
} from "@/features/demo-state";

import { DemoLocaleProvider } from "../_i18n/demo-locale-provider";
import styles from "../demo.module.css";
import { PilaDemoHeader } from "./pila-demo-header";
import { RoleTabs } from "./role-tabs";
import { UiPrimitiveShowcase } from "./ui-primitive-showcase";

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
  const locale = resolveDemoLocale(language);
  const { dispatch, state } = useDemoState();
  const customerShop = selectCustomerShop(state);
  const customerService = selectService(state);
  const customerMetrics = selectShopQueueMetrics(state, customerShop);
  const merchantShop = selectMerchantShop(state);
  const merchantMetrics = selectShopQueueMetrics(state, merchantShop);
  const merchantSchedule = selectScheduleForShop(state, merchantShop);
  const customerOffer = customerShop.primaryService;

  const setSelectedRole = (role: DemoRole) => {
    dispatch({ role, type: "select-role" });
  };

  return (
    <main className={styles.page} lang={language}>
      <div className={styles.frame} data-testid="pila-demo-frame">
        <PilaDemoHeader />

        <RoleTabs onRoleChange={setSelectedRole} selectedRole={state.selectedRole} />

        <section
          aria-labelledby="customer-role-tab"
          className={styles.previewPanel}
          hidden={state.selectedRole !== "customer"}
          id="customer-role-panel"
          role="tabpanel"
        >
          <p className={`${styles.eyebrow} pila-type-label`}>{t("demo.eyebrow")}</p>
          <h1 className="pila-type-section" id="demo-heading">
            {t("demo.heading")}
          </h1>
          <p className={styles.intro}>{t("demo.intro")}</p>

          <section className={styles.typeSpecimen} aria-labelledby="type-specimen-heading">
            <div className={styles.sampleHeading}>
              <h2 className="pila-type-card-title" id="type-specimen-heading">
                {customerShop.name}
              </h2>
              <span className={`${styles.sampleTag} pila-type-tag`}>{t("shop.sample")}</span>
            </div>
            <p className={styles.samplePrice}>
              {t("shop.price", {
                duration: customerOffer.durationMinutes,
                price: formatPeso(customerOffer.priceCentavos),
                service: localizeService(customerService, locale),
              })}
            </p>
            <dl className={styles.sampleStats}>
              <div>
                <dt className="pila-type-label">{t("shop.stats.waiting")}</dt>
                <dd className="pila-type-stat">{customerMetrics.waiting}</dd>
              </div>
              <div>
                <dt className="pila-type-label">{t("shop.stats.estimate")}</dt>
                <dd className="pila-type-stat">{customerMetrics.estimatedWaitMinutes}m</dd>
              </div>
              <div>
                <dt className="pila-type-label">{t("shop.stats.spots")}</dt>
                <dd className="pila-type-stat">{customerMetrics.spotsLeft}</dd>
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

        <section
          aria-labelledby="merchant-role-tab"
          className={styles.previewPanel}
          hidden={state.selectedRole !== "merchant"}
          id="merchant-role-panel"
          role="tabpanel"
        >
          <p className={`${styles.eyebrow} pila-type-label`}>{t("merchant.eyebrow")}</p>
          <div className={styles.merchantHeading}>
            <div>
              <h1 className="pila-type-section">{merchantShop.name}</h1>
              <p className={styles.merchantSummary}>
                {t("merchant.summary", {
                  closesAt: formatClockTime(merchantSchedule.weekday.closesAt),
                  onDuty: merchantMetrics.onDutyStaff,
                })}
              </p>
            </div>
            <span className={`${styles.sampleTag} pila-type-tag`}>{t("shop.sample")}</span>
          </div>
          <p className={styles.intro}>{t("merchant.intro")}</p>
        </section>

        <UiPrimitiveShowcase />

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
      <DemoStateProvider>
        <LocalizedDemoExperience />
      </DemoStateProvider>
    </DemoLocaleProvider>
  );
}
