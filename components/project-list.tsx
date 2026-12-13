import type { Project } from "@/content/projects";
import { Card, CardGrid } from "./card-grid";
import { ProjectActions } from "./project-link";
import { ProjectPreview } from "./project-preview";
import styles from "./project-list.module.css";

export function ProjectList({ items }: { items: readonly Project[] }) {
  return (
    <CardGrid columns={4}>
      {items.map((project) => (
        <Card
          id={project.slug}
          key={project.slug}
          tone={project.tone}
          className={styles.card}
          media={
            <div className={styles.media}>
              <ProjectPreview project={project} compact />
            </div>
          }
        >
          <h3 className={styles.title}>{project.name}</h3>
          <p>{project.summary}</p>
          <ProjectActions project={project} compact />
        </Card>
      ))}
    </CardGrid>
  );
}
