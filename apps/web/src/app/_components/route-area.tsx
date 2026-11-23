import Link from "next/link";

import styles from "./route-area.module.css";

type RouteAreaProps = Readonly<{
  area: "admin" | "customer" | "merchant";
  description: string;
  title: string;
}>;

const areaLabels: Record<RouteAreaProps["area"], string> = {
  admin: "Future administration area",
  customer: "Customer area",
  merchant: "Merchant area",
};

export function RouteArea({ area, description, title }: RouteAreaProps) {
  return (
    <main className={styles.page} data-route-area={area}>
      <nav className={styles.nav} aria-label={`${areaLabels[area]} navigation`}>
        <Link className={styles.brand} href="/" aria-label="Pila home">
          Pila
        </Link>
        <Link className={styles.backLink} href="/roadmap">
          View roadmap
        </Link>
      </nav>

      <section className={styles.content}>
        <p className={styles.eyebrow}>{areaLabels[area]}</p>
        <h1>{title}</h1>
        <p className={styles.description}>{description}</p>
        <p className={styles.status} role="status">
          Route shell ready · Product features are planned for later sprints
        </p>
      </section>
    </main>
  );
}
