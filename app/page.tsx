import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { ProjectList } from "@/components/project-list";
import { StudioMotto } from "@/components/studio-motto";
import { projects } from "@/content/site";

const featuredProjects = projects.slice(0, 4);

export default function HomePage() {
  return (
    <>
      <PageIntro
        title="Geleceği Birlikte"
        accent="İnşa Ediyoruz"
        description={
          <>Modern teknolojilerle markanızı büyütüyor, günlük işlerinizi kolaylaştıran ürünler geliştiriyoruz.</>
        }
        actions={
          <>
            <Link className="button" href="#one-cikan-projeler">Projeleri inceleyin</Link>
            <Link className="text-link" href="/iletisim">İletişime geçin</Link>
          </>
        }
      />

      <StudioMotto />

      <section className="screen screen-flow screen-muted" id="one-cikan-projeler" aria-labelledby="home-projects-heading">
        <div className="shell">
          <div className="section-heading">
            <h2 className="section-title" id="home-projects-heading">Öne çıkan projeler</h2>
            <Link className="text-link" href="/projelerimiz">Tüm projeler</Link>
          </div>
          <ProjectList items={featuredProjects} />
        </div>
      </section>

    </>
  );
}
