import { home } from "@/content/pages";
import { Section } from "./section";
import styles from "./studio-motto.module.css";

export function StudioMotto() {
  return (
    <Section labelledBy="studio-motto-title" className={styles.motto}>
      <h2 id="studio-motto-title" className="eyebrow" lang="en">{home.motto.title}</h2>
      <p className="display-title">{home.motto.text}</p>
    </Section>
  );
}
