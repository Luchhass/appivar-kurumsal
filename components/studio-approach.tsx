import { home } from "@/content/pages";
import { Section } from "./section";
import styles from "./studio-approach.module.css";

export function StudioApproach() {
  const { title, priorities } = home.approach;

  return (
    <Section id="yaklasimimiz" labelledBy="approach-heading" title={title} className={styles.section}>
      <div className={styles.grid}>
        {priorities.map(({ title, description }) => (
          <article className={styles.card} key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
