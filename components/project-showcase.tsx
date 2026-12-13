import type { Project } from "@/content/projects";
import { ProjectActions } from "./project-link";
import { ProjectPreview } from "./project-preview";
import { Section } from "./section";
import styles from "./project-showcase.module.css";

type ProjectShowcaseProps = {
  project: Project;
  eager?: boolean;
};

export function ProjectShowcase({ project, eager = false }: ProjectShowcaseProps) {
  const headingId = `${project.slug}-heading`;

  return (
    <Section id={project.slug} labelledBy={headingId} tone={project.tone} className={styles.showcase}>
      <div className={styles.panel} data-project-panel>
        <div className={styles.copy}>
          <h2 id={headingId} className={styles.title}>
            {project.headline} <span>{project.name}</span>
          </h2>
          <p className="lead">{project.description}</p>
          <ProjectActions project={project} />
        </div>
        <ProjectPreview project={project} eager={eager} />
      </div>
    </Section>
  );
}
