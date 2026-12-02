import { useTranslation } from "react-i18next";

import {
  formatClockTime,
  formatCutoffTime,
  formatPeso,
  localizeService,
  resolveDemoLocale,
  type ServiceId,
  type ShopAvailabilityStatus,
  selectCustomerShopResults,
  selectService,
  selectServiceAvailability,
  useDemoState,
} from "@/features/demo-state";

import styles from "../demo.module.css";
import { ServiceSelector } from "./service-selector";

function mapSearchUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

const availabilityKeys: Record<
  Exclude<ShopAvailabilityStatus, "open">,
  { action: string; badge: string; message: string }
> = {
  closed: {
    action: "shop.availability.closed.action",
    badge: "shop.availability.closed.badge",
    message: "shop.availability.closed.message",
  },
  full: {
    action: "shop.availability.full.action",
    badge: "shop.availability.full.badge",
    message: "shop.availability.full.message",
  },
  "no-qualified-staff": {
    action: "shop.availability.noQualifiedStaff.action",
    badge: "shop.availability.noQualifiedStaff.badge",
    message: "shop.availability.noQualifiedStaff.message",
  },
  "too-late": {
    action: "shop.availability.tooLate.action",
    badge: "shop.availability.tooLate.badge",
    message: "shop.availability.tooLate.message",
  },
};

export function CustomerDiscovery() {
  const { i18n, t } = useTranslation();
  const locale = resolveDemoLocale(i18n.language);
  const { dispatch, state } = useDemoState();
  const service = selectService(state);
  const availability = selectServiceAvailability(state);
  const shopResults = selectCustomerShopResults(state);
  const allClosed =
    shopResults.length > 0 && shopResults.every((result) => result.status === "closed");
  const firstResult = shopResults[0];

  const setSelectedService = (serviceId: ServiceId) => {
    dispatch({ serviceId, type: "select-service" });
  };

  const setTwoPmSample = () => {
    dispatch({ sampleClock: "14:00", sampleTime: "14:00", type: "select-sample-clock" });
  };

  return (
    <main className={styles.customerWorkspace} id="viewCustomer">
      <div aria-live="polite" id="cTicket" />

      <ServiceSelector
        availability={availability}
        onServiceChange={setSelectedService}
        selectedServiceId={state.selectedServiceId}
      />

      <div className={styles.allClosed} hidden={!allClosed} id="allClosed">
        <p className={styles.note}>{t("customer.allClosed")}</p>
        <button className={styles.linkButton} onClick={setTwoPmSample} type="button">
          {t("customer.tryClock")}
        </button>
      </div>

      <form className={styles.joinSheet} autoComplete="off" hidden id="joinSheet">
        <span className={styles.label} id="joinFor">
          {firstResult
            ? t("customer.joining", {
                price: formatPeso(firstResult.offer.priceCentavos),
                service: localizeService(service, locale),
                shop: firstResult.shop.name,
              })
            : ""}
        </span>
        <label className={styles.field}>
          <span className={styles.label}>{t("customer.yourName")}</span>
          <input id="joinName" maxLength={24} required type="text" />
        </label>
        <div className={styles.buttonRow}>
          <button className={`${styles.button} ${styles.primaryButton}`} type="submit">
            {t("customer.getNumber")}
          </button>
          <button className={styles.button} type="button">
            {t("customer.cancel")}
          </button>
        </div>
        <p className={styles.note}>{t("customer.privacy")}</p>
      </form>

      <div className={styles.shops} id="shopList">
        {shopResults.map(({ metrics, offer, schedule, shop, status }) => {
          const isJoinable = status === "open";
          const statusKeys = availabilityKeys[status as Exclude<ShopAvailabilityStatus, "open">];

          return (
            <article className={styles.shopCard} data-status={status} key={shop.id}>
              <header>
                <div>
                  <h3 className="pila-type-card-title">
                    {shop.name}{" "}
                    <span className={`${styles.sampleTag} pila-type-tag`}>{t("shop.sample")}</span>
                  </h3>
                  <p className={styles.address}>
                    {shop.address} ·{" "}
                    <a href={mapSearchUrl(shop.address)} rel="noopener" target="_blank">
                      {t("shop.map")}
                    </a>
                  </p>
                </div>
                <span className={styles.openPill} data-status={status}>
                  {isJoinable
                    ? t("shop.openUntil", {
                        time: formatClockTime(schedule.weekday.closesAt),
                      })
                    : t(statusKeys.badge)}
                </span>
              </header>

              <p className={styles.shopPrice}>
                {t("shop.price", {
                  duration: offer.durationMinutes,
                  price: formatPeso(offer.priceCentavos),
                  service: localizeService(service, locale),
                })}
              </p>

              <dl className={styles.shopStats}>
                <div>
                  <dt>{t("shop.stats.waiting")}</dt>
                  <dd className="pila-type-stat">{metrics.waiting}</dd>
                </div>
                <div>
                  <dt>{t("shop.stats.serving")}</dt>
                  <dd className="pila-type-stat">{metrics.serving}</dd>
                </div>
                <div>
                  <dt>{t("shop.stats.freeStaff")}</dt>
                  <dd className="pila-type-stat">
                    {metrics.availableStaff}/{metrics.onDutyStaff}
                  </dd>
                </div>
                <div>
                  <dt>{t("shop.stats.estimate")}</dt>
                  <dd className="pila-type-stat">
                    {status === "closed" ? "—" : `${metrics.estimatedWaitMinutes}m`}
                  </dd>
                </div>
                <div>
                  <dt>{t("shop.stats.spots")}</dt>
                  <dd className="pila-type-stat">{metrics.spotsLeft}</dd>
                </div>
              </dl>

              <p className={styles.note} id={`${shop.id}-availability`}>
                {isJoinable
                  ? t("shop.cutoff", {
                      time: formatCutoffTime(schedule.weekday.closesAt, offer.durationMinutes),
                    })
                  : t(statusKeys.message)}
              </p>
              <button
                aria-describedby={`${shop.id}-availability`}
                className={`${styles.button} ${isJoinable ? styles.primaryButton : ""}`}
                disabled={!isJoinable}
                type="button"
              >
                {isJoinable ? t("shop.joinQueue") : t(statusKeys.action)}
              </button>
            </article>
          );
        })}
      </div>
    </main>
  );
}
