import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { ProjectList } from "@/components/project-list";
import { projects } from "@/content/site";

const products = projects.slice(0, 4);
const services = projects.slice(4);

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        title="Geliştirdiğimiz"
        accent="ürünler"
        description="Restoran, eğitim ve işletme yönetimi için geliştirdiğimiz ürünleri yakından tanıyın."
        actions={
          <>
            <Link className="button" href="#yazilim-urunleri">Yazılım ürünleri</Link>
            <Link className="text-link" href="#web-ve-dijital-menu">Web ve dijital menü</Link>
          </>
        }
      />

      <section className="screen screen-flow screen-muted" id="yazilim-urunleri" aria-labelledby="products-heading">
        <div className="shell">
          <div className="section-heading">
            <h2 className="section-title" id="products-heading">Yazılım ürünleri</h2>
          </div>
          <ProjectList items={products} />
        </div>
      </section>

      <section className="screen screen-flow screen-tint" id="web-ve-dijital-menu" aria-labelledby="services-heading">
        <div className="shell">
          <div className="section-heading">
            <h2 className="section-title" id="services-heading">Web ve dijital menü</h2>
          </div>
          <ProjectList items={services} />
        </div>
      </section>
    </>
  );
}
