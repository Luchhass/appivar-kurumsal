import styles from "./services-section.module.css";

const services = [
  { title: "Web geliştirme", description: "Markanıza özel, mobil ve masaüstüne uyumlu kurumsal web siteleri geliştiriyoruz.", icon: "M3 4h18v13H3zM8 21h8m-4-4v4M3 7h18" },
  { title: "Uygulama geliştirme", description: "Sipariş, anket ve iş takibi gibi süreçler için ihtiyaca özel yazılımlar geliştiriyoruz.", icon: "m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18" },
  { title: "Mobil uygulamalar", description: "Ürünlerinize ve hizmetlerinize telefondan kolayca erişilebilen mobil uygulamalar tasarlıyoruz.", icon: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 16h2M10 5h4" },
  { title: "Teknik SEO", description: "Site hızı, sayfa yapısı ve taranabilirlik üzerinde çalışarak arama görünürlüğünü destekliyoruz.", icon: "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-2 4 6 6M7 11l2-2 2 1 2-2" },
  { title: "Arayüz ve kullanıcı deneyimi", description: "Web ve mobil ürünlerde anlaşılır arayüzler ve kısa, kullanışlı işlem akışları tasarlıyoruz.", icon: "M3 4h18v16H3zM3 8h18M9 8v12m3-9h6m-6 3h4" },
  { title: "QR menü çözümleri", description: "Restoran menülerine QR kodla erişilmesini sağlayan dijital menüler hazırlıyoruz.", icon: "M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h2v2h4m-6 4h2m4-6v6" },
] as const;

export function ServicesSection() {
  return (
    <section className="screen screen-muted" id="hizmetlerimiz" aria-labelledby="services-title">
      <div className="shell">
        <h2 className={`section-title ${styles.title}`} id="services-title">Hizmetlerimiz</h2>

        <ul className={styles.grid} role="list">
          {services.map(({ title, description, icon }) => (
            <li className={styles.card} key={title}>
              <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d={icon} />
              </svg>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

