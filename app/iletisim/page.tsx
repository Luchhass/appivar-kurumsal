import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/content/site";
import { ContactForm } from "./contact-form";

export default function ContactPage() {
  return (
    <>
      <PageIntro
        title="Birlikte neler"
        accent="yapabiliriz?"
        description="Projenizi, sorunuzu ya da iş birliği fikrinizi bizimle paylaşın."
        actions={
          <>
            <Link className="button" href="#mesaj-gonder">Mesaj gönderin</Link>
            <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>
            <a className="text-link" href={site.phoneHref}>{site.phone}</a>
          </>
        }
      />
      <ContactForm />
    </>
  );
}
