import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";

import {
  formatClockTime,
  resolveSampleClockTime,
  type SampleClock as SampleClockValue,
  useDemoState,
} from "@/features/demo-state";

import styles from "../demo.module.css";

const sampleClockOptions: Array<{ label: string; value: SampleClockValue }> = [
  { label: "clock.realTime", value: "real-time" },
  { label: "10:00 AM", value: "10:00" },
  { label: "2:00 PM", value: "14:00" },
  { label: "6:45 PM", value: "18:45" },
  { label: "8:30 PM", value: "20:30" },
];

export function SampleClock() {
  const { t } = useTranslation();
  const { dispatch, state } = useDemoState();

  const selectClock = useCallback(
    (sampleClock: SampleClockValue) => {
      dispatch({
        sampleClock,
        sampleTime: resolveSampleClockTime(sampleClock),
        type: "select-sample-clock",
      });
    },
    [dispatch],
  );

  useEffect(() => {
    if (state.sampleClock !== "real-time") {
      return;
    }

    const updateRealTime = () => selectClock("real-time");
    updateRealTime();
    const interval = window.setInterval(updateRealTime, 30_000);

    return () => window.clearInterval(interval);
  }, [selectClock, state.sampleClock]);

  return (
    <footer className={styles.sampleClock}>
      <label className={styles.sampleClockField} htmlFor="sampleClock">
        <span className={styles.sampleClockLabel}>{t("clock.title")}</span>
        <select
          id="sampleClock"
          onChange={(event) => selectClock(event.target.value as SampleClockValue)}
          value={state.sampleClock}
        >
          {sampleClockOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.value === "real-time" ? t(option.label) : option.label}
            </option>
          ))}
        </select>
      </label>
      <div className={styles.sampleClockCopy}>
        <p>{t("clock.current", { time: formatClockTime(state.sampleTime) })}</p>
        <p>{t("clock.helper")}</p>
      </div>
    </footer>
  );
}
