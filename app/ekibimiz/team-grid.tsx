import { Card, CardGrid } from "@/components/card-grid";
import { team } from "@/content/company";
import styles from "./team-section.module.css";

export function TeamGrid() {
  return (
    <CardGrid>
      {team.map(({ name, role, detail, tone }) => (
        <Card key={name} tone={tone}>
          <div className={styles.profile}>
            <span className={styles.avatar} aria-hidden="true">
              {name.split(/\s+/).map((part) => part[0]).join("")}
            </span>
            <div className={styles.bio}>
              <p className="eyebrow">{role}</p>
              <h3>{name}</h3>
              <p>{detail}</p>
            </div>
          </div>
        </Card>
      ))}
    </CardGrid>
  );
}
