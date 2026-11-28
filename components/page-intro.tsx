import type { ReactNode } from "react";
import "@fontsource/barlow-condensed/900.css";
import styles from "./page-intro.module.css";

type PageIntroProps = {
  title: string;
  accent?: string;
  description: ReactNode;
  actions: ReactNode;
};

export function PageIntro({ title, accent, description, actions }: PageIntroProps) {
  return (
    <section className="screen page-intro" aria-labelledby="page-heading">
      <div className={styles.frame}>
        <div className={styles.message}>
          <h1 className={styles.heading} id="page-heading">
            <span className={styles.headline}>{title}</span>
            {accent && <span className={styles.accentLine}>{accent}</span>}
          </h1>

          <p className={styles.description}>{description}</p>
        </div>

        <div className={styles.actions}>{actions}</div>
      </div>
    </section>
  );
}
