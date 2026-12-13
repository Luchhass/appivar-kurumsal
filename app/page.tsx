import Link from "next/link";
import { StudioApproach } from "@/components/studio-approach";
import { PageIntro } from "@/components/page-intro";
import { ProjectList } from "@/components/project-list";
import { Section } from "@/components/section";
import { StudioMotto } from "@/components/studio-motto";
import { home } from "@/content/pages";
import { projects } from "@/content/projects";

export default function HomePage() {
  const { intro, featured } = home;

  return (
    <>
      <PageIntro
        {...intro}
        actions={
          <>
            <Link className="button" href="#one-cikan-projeler">{featured.explore}</Link>
            <Link className="text-link" href="/iletisim">{featured.contact}</Link>
          </>
        }
      />
      <StudioMotto />
      <Section
        id="one-cikan-projeler"
        labelledBy="home-projects-heading"
        title={featured.title}
        action={<Link className="text-link" href="/projelerimiz">{featured.all}</Link>}
        surface="soft"
      >
        <ProjectList items={projects.slice(0, 4)} />
      </Section>
      <StudioApproach />
    </>
  );
}
