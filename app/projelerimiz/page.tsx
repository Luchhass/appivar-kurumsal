import { PageIntro } from "@/components/page-intro";
import { ProjectShowcase } from "@/components/project-showcase";
import { intros } from "@/content/pages";
import { projects } from "@/content/projects";

export default function ProjectsPage() {
  return (
    <>
      <PageIntro {...intros.projects} />
      {projects.map((project, index) => (
        <ProjectShowcase key={project.slug} project={project} eager={index === 0} />
      ))}
    </>
  );
}
