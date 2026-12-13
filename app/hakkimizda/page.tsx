import { PageIntro } from "@/components/page-intro";
import { Section } from "@/components/section";
import { about } from "@/content/company";
import { intros, sectionTitles } from "@/content/pages";
import { ServicesSection } from "./services-section";
import styles from "./about-story.module.css";

export default function AboutPage() {
  return (
    <>
      <PageIntro {...intros.about} />
      <Section id="hikayemiz" labelledBy="about-heading" title={sectionTitles.about}>
        <div className={styles.story}>
          {about.map(({ title, text }) => (
            <article key={title}>
              <h3 className="subheading">{title}</h3>
              <p className="lead">{text}</p>
            </article>
          ))}
        </div>
      </Section>
      <ServicesSection />
    </>
  );
}
