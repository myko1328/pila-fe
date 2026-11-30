import type { ComponentPropsWithoutRef } from "react";

import styles from "./ui-primitives.module.css";

type BadgeTone = "default" | "error" | "success" | "warning";

type BadgeProps = Omit<ComponentPropsWithoutRef<"span">, "className"> & {
  tone?: BadgeTone;
};

const toneClasses: Record<BadgeTone, string> = {
  default: "",
  error: styles.badgeError as string,
  success: styles.badgeSuccess as string,
  warning: styles.badgeWarning as string,
};

export function Badge({ tone = "default", ...props }: BadgeProps) {
  return <span className={`${styles.badge} ${toneClasses[tone]}`} {...props} />;
}
