import { type ComponentPropsWithoutRef, useId } from "react";

import styles from "./ui-primitives.module.css";

type FieldProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "aria-describedby" | "aria-invalid" | "className"
> & {
  error?: string;
  hint?: string;
  label: string;
  success?: string;
};

export function Field({ error, hint, id, label, success, ...props }: FieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const description = error ?? success ?? hint;
  const descriptionId = `${inputId}-message`;
  const stateClass = error ? styles.fieldError : success ? styles.fieldSuccess : "";

  return (
    <div className={`${styles.field} ${stateClass}`}>
      <label className={styles.fieldLabel} htmlFor={inputId}>
        {label}
      </label>
      <input
        aria-describedby={description ? descriptionId : undefined}
        aria-invalid={error ? true : undefined}
        className={styles.input}
        id={inputId}
        {...props}
      />
      {description ? (
        <p className={styles.fieldMessage} id={descriptionId}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
