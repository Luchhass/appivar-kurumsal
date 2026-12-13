import Link from "next/link";
import { navigation, site } from "@/content/site";
import { Brand } from "./brand";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div className={styles.identity}>
            <Brand ink={false} />
            <p>{site.description}</p>
          </div>

          <nav aria-labelledby="footer-links-heading">
            <h2 className="eyebrow" id="footer-links-heading">Sayfalar</h2>
            <ul className={styles.links} role="list">
              {navigation.map(({ href, label }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className={styles.contactGroup}>
            <h2 className="eyebrow">İletişim</h2>
            <address className={styles.contact}>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.phoneHref}>{site.phone}</a>
            </address>
          </div>
        </div>

        <p className={styles.legal}>
          <small className="small">© {site.foundingYear} {site.name}. Tüm hakları saklıdır.</small>
        </p>
      </div>
    </footer>
  );
}
