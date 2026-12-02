"use client";

import { useTranslation } from "react-i18next";

import {
  type DemoRole,
  DemoStateProvider,
  formatClockTime,
  selectMerchantShop,
  selectScheduleForShop,
  selectShopQueueMetrics,
  useDemoState,
} from "@/features/demo-state";

import { DemoLocaleProvider } from "../_i18n/demo-locale-provider";
import styles from "../demo.module.css";
import { CustomerDiscovery } from "./customer-discovery";
import { PilaDemoHeader } from "./pila-demo-header";
import { RoleTabs } from "./role-tabs";
import { SampleClock } from "./sample-clock";

function LocalizedDemoExperience() {
  const { i18n, t } = useTranslation();
  const language = i18n.language;
  const { dispatch, state } = useDemoState();
  const merchantShop = selectMerchantShop(state);
  const merchantMetrics = selectShopQueueMetrics(state, merchantShop);
  const merchantSchedule = selectScheduleForShop(state, merchantShop);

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
          <CustomerDiscovery />
        </section>

        <section
          aria-labelledby="merchant-role-tab"
          className={`${styles.previewPanel} ${styles.merchantPanel}`}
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

        <SampleClock />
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
