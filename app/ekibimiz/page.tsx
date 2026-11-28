import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { TeamGrid } from "./team-grid";

export default function TeamPage() {
  return (
    <>
      <PageIntro
        title="Ürünlerin arkasındaki"
        accent="ekip"
        description="İşletmelerin günlük ihtiyaçlarına yazılımla çözüm üreten küçük ve çevik bir ekibiz."
        actions={<Link className="button" href="/iletisim">Ekibimize ulaşın</Link>}
      />
      <section className="screen screen-flow screen-muted" aria-labelledby="team-focus">
        <div className="shell">
          <div className="section-heading">
            <h2 className="section-title" id="team-focus">Ekibimiz</h2>
          </div>
          <TeamGrid />
        </div>
      </section>
    </>
  );
}
