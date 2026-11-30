import type { ComponentPropsWithoutRef } from "react";

import styles from "./ui-primitives.module.css";

type CardTone = "default" | "error" | "success";

type CardProps = Omit<ComponentPropsWithoutRef<"section">, "className"> & {
  tone?: CardTone;
};

const toneClasses: Record<CardTone, string> = {
  default: "",
  error: styles.cardError as string,
  success: styles.cardSuccess as string,
};

export function Card({ tone = "default", ...props }: CardProps) {
  return <section className={`${styles.card} ${toneClasses[tone]}`} {...props} />;
}
