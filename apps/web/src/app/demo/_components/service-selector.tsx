import { useTranslation } from "react-i18next";

import {
  localizeService,
  resolveDemoLocale,
  type ServiceAvailability,
  type ServiceId,
} from "@/features/demo-state";

import styles from "../demo.module.css";

type ServiceSelectorProps = {
  availability: ServiceAvailability[];
  onServiceChange: (serviceId: ServiceId) => void;
  selectedServiceId: ServiceId;
};

export function ServiceSelector({
  availability,
  onServiceChange,
  selectedServiceId,
}: ServiceSelectorProps) {
  const { i18n, t } = useTranslation();
  const locale = resolveDemoLocale(i18n.language);

  return (
    <section className={styles.discoveryCard} aria-labelledby="service-selector-heading">
      <h2 className="pila-type-section" id="service-selector-heading">
        {t("serviceSelector.heading")}
      </h2>

      <fieldset className={styles.serviceOptions} aria-label={t("serviceSelector.ariaLabel")}>
        {availability.map(({ openShopCount, service }) => {
          const selected = service.id === selectedServiceId;
          const serviceName = localizeService(service, locale);

          return (
            <button
              aria-label={t("serviceSelector.optionLabel", {
                count: openShopCount,
                service: serviceName,
              })}
              aria-pressed={selected}
              className={styles.serviceOption}
              data-selected={selected || undefined}
              key={service.id}
              onClick={() => onServiceChange(service.id)}
              type="button"
            >
              <b className={styles.serviceName}>{serviceName}</b>
              <small className={styles.serviceCount}>
                {t("serviceSelector.openCount", { count: openShopCount })}
              </small>
            </button>
          );
        })}
      </fieldset>
    </section>
  );
}
