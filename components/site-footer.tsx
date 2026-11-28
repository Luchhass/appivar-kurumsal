import Link from "next/link";
import { navigation, site } from "@/content/site";
import { Brand } from "./brand";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className={styles.columns}>
        <div className={styles.identity}>
          <Brand />
          <p>İşletmelerin günlük işlerini kolaylaştıran web ve mobil yazılım ürünleri geliştiriyoruz.</p>
        </div>

        <nav aria-labelledby="footer-links-heading">
          <h2 className={styles.heading} id="footer-links-heading">Hızlı bağlantılar</h2>
          <ul className={styles.links} role="list">
            {navigation.map(({ href, label }) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={styles.heading}>İletişim</h2>
          <address className={styles.contact}>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phoneHref}>{site.phone}</a>
          </address>
        </div>
      </div>

      <p className={styles.legal}>
        <small>© {site.foundingYear} {site.name}. Tüm hakları saklıdır.</small>
      </p>
    </footer>
  );
}
