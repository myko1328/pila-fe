import styles from "./ui-primitives.module.css";

type MetricTone = "default" | "success" | "warning";

type MetricProps = {
  helper?: string;
  label: string;
  tone?: MetricTone;
  value: string;
};

const toneClasses: Record<MetricTone, string> = {
  default: "",
  success: styles.metricSuccess as string,
  warning: styles.metricWarning as string,
};

export function Metric({ helper, label, tone = "default", value }: MetricProps) {
  return (
    <div className={`${styles.metric} ${toneClasses[tone]}`}>
      <p className={`${styles.metricLabel} pila-type-label`}>{label}</p>
      <p className={`${styles.metricValue} pila-type-stat`}>{value}</p>
      {helper ? <p className={styles.metricHelper}>{helper}</p> : null}
    </div>
  );
}
