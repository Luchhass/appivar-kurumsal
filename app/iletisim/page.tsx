import { PageIntro } from "@/components/page-intro";
import { Section } from "@/components/section";
import { contact } from "@/content/contact";
import { intros } from "@/content/pages";
import { site } from "@/content/site";
import { ContactForm } from "./contact-form";
import styles from "./contact-form.module.css";

export default function ContactPage() {
  return (
    <>
      <PageIntro {...intros.contact} />
      <Section id="mesaj-gonder" labelledBy="contact-title" surface="soft" className={styles.section}>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <div className={styles.copy}>
              <h2 id="contact-title">{contact.title}</h2>
              <p className="lead">{contact.description}</p>
            </div>
            <address className={styles.channels}>
              <a className={styles.channel} href={`mailto:${site.email}`}>
                <span className="eyebrow">{contact.emailLabel}</span>
                <span className={styles.channelValue}>{site.email}</span>
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </a>
              <a className={styles.channel} href={site.phoneHref}>
                <span className="eyebrow">{contact.phoneLabel}</span>
                <span className={styles.channelValue}>{site.phone}</span>
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </a>
            </address>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
