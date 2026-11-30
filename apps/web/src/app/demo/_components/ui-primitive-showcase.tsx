"use client";

import { useTranslation } from "react-i18next";

import { Badge, Button, Card, Field, Metric } from "@/components/ui";
import { selectMerchantShop, selectShopQueueMetrics, useDemoState } from "@/features/demo-state";

import styles from "../demo.module.css";

export function UiPrimitiveShowcase() {
  const { t } = useTranslation();
  const { state } = useDemoState();
  const merchantMetrics = selectShopQueueMetrics(state, selectMerchantShop(state));

  return (
    <section className={styles.primitiveShowcase} aria-labelledby="primitive-showcase-heading">
      <div className={styles.primitiveShowcaseHeading}>
        <div>
          <p className={`${styles.eyebrow} pila-type-label`}>{t("primitives.eyebrow")}</p>
          <h2 className="pila-type-section" id="primitive-showcase-heading">
            {t("primitives.heading")}
          </h2>
        </div>
        <Badge tone="success">{t("primitives.ready")}</Badge>
      </div>

      <p className={styles.primitiveIntro}>{t("primitives.intro")}</p>

      <Card aria-label={t("primitives.actionsLabel")}>
        <div className={styles.primitiveActions}>
          <Button>{t("primitives.primaryAction")}</Button>
          <Button variant="secondary">{t("primitives.secondaryAction")}</Button>
          <Button variant="danger">{t("primitives.dangerAction")}</Button>
          <Button disabled>{t("primitives.disabledAction")}</Button>
        </div>
      </Card>

      <div className={styles.primitiveGrid}>
        <Card aria-label={t("primitives.fieldsLabel")}>
          <div className={styles.primitiveFields}>
            <Field
              defaultValue={t("primitives.customerName")}
              hint={t("primitives.nameHint")}
              label={t("primitives.nameLabel")}
            />
            <Field
              defaultValue="@"
              error={t("primitives.fieldError")}
              label={t("primitives.errorLabel")}
            />
            <Field
              defaultValue={t("primitives.validValue")}
              label={t("primitives.successLabel")}
              success={t("primitives.fieldSuccess")}
            />
          </div>
        </Card>

        <Card aria-label={t("primitives.statusLabel")} tone="success">
          <div className={styles.primitiveBadges}>
            <Badge>{t("primitives.badgeDefault")}</Badge>
            <Badge tone="success">{t("primitives.badgeSuccess")}</Badge>
            <Badge tone="warning">{t("primitives.badgeWarning")}</Badge>
            <Badge tone="error">{t("primitives.badgeError")}</Badge>
          </div>
          <div className={styles.primitiveMetrics}>
            <Metric label={t("primitives.waitingLabel")} value={String(merchantMetrics.waiting)} />
            <Metric
              label={t("primitives.availableLabel")}
              tone="success"
              value={String(merchantMetrics.onDutyStaff)}
            />
            <Metric
              helper={t("primitives.waitHelper")}
              label={t("primitives.waitLabel")}
              tone="warning"
              value={`${merchantMetrics.estimatedWaitMinutes}m`}
            />
          </div>
        </Card>
      </div>
    </section>
  );
}
