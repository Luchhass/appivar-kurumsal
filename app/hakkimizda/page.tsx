import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { about } from "@/content/site";
import { ServicesSection } from "./services-section";
import styles from "./about-story.module.css";

export default function AboutPage() {
  return (
    <>
      <PageIntro
        title="Appivar nasıl"
        accent="başladı?"
        description="2026’da küçük bir ekiple başladık; farklı sektörler için yazılım ürünleri geliştiriyoruz."
        actions={
          <>
            <Link className="button" href="#hikayemiz">Hikâyemizi okuyun</Link>
            <Link className="text-link" href="#hizmetlerimiz">Hizmetlerimiz</Link>
            <Link className="text-link" href="/ekibimiz">Ekibimizi tanıyın</Link>
          </>
        }
      />

      <section className={`screen screen-flow ${styles.section}`} id="hikayemiz" aria-labelledby="about-heading">
        <div className="shell">
          <div className="section-heading">
            <h2 className="section-title" id="about-heading">Hikâyemiz ve yaklaşımımız</h2>
          </div>
          <div className={styles.copy}>
            <article>
              <h3>Hikâyemiz</h3>
              <p>{about.story}</p>
            </article>
            <article>
              <h3>Misyonumuz</h3>
              <p>{about.mission}</p>
            </article>
            <article>
              <h3>Vizyonumuz</h3>
              <p>{about.vision}</p>
            </article>
          </div>
        </div>
      </section>

      <ServicesSection />
    </>
  );
}
