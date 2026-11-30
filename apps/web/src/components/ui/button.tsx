import type { ComponentPropsWithoutRef } from "react";

import styles from "./ui-primitives.module.css";

type ButtonVariant = "danger" | "primary" | "secondary";

type ButtonProps = Omit<ComponentPropsWithoutRef<"button">, "className"> & {
  variant?: ButtonVariant;
};

export function Button({ type = "button", variant = "primary", ...props }: ButtonProps) {
  return <button className={`${styles.button} ${styles[variant]}`} type={type} {...props} />;
}
