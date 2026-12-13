import { PageIntro } from "@/components/page-intro";
import { Section } from "@/components/section";
import { intros, sectionTitles } from "@/content/pages";
import { TeamGrid } from "./team-grid";

export default function TeamPage() {
  return (
    <>
      <PageIntro {...intros.team} />
      <Section labelledBy="team-focus" title={sectionTitles.team} surface="soft">
        <TeamGrid />
      </Section>
    </>
  );
}
