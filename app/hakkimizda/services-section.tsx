import { Card, CardGrid } from "@/components/card-grid";
import { Section } from "@/components/section";
import { services } from "@/content/company";
import { sectionTitles } from "@/content/pages";
import styles from "./services-section.module.css";

export function ServicesSection() {
  return (
    <Section id="hizmetlerimiz" labelledBy="services-title" title={sectionTitles.services} surface="soft">
      <CardGrid>
        {services.map(({ title, description, icon, tone }) => (
          <Card key={title} tone={tone} tinted>
            <div className={styles.heading}>
              <h3>{title}</h3>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d={icon} />
              </svg>
            </div>
            <p>{description}</p>
          </Card>
        ))}
      </CardGrid>
    </Section>
  );
}
