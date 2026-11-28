import styles from "./team-section.module.css";

export const team = [
  { name: "Deniz Aras", role: "Kurucu & Ürün Stratejisi", detail: "Ürün vizyonu, iş geliştirme", image: "https://i.pravatar.cc/640?img=12" },
  { name: "Selin Kaya", role: "Kıdemli Frontend Geliştirici", detail: "Web deneyimleri, tasarım sistemleri", image: "https://i.pravatar.cc/640?img=47" },
  { name: "Mert Yılmaz", role: "Backend Geliştirici", detail: "API mimarileri, veri altyapısı", image: "https://i.pravatar.cc/640?img=11" },
  { name: "Ece Demir", role: "Ürün Tasarımcısı", detail: "Araştırma, kullanıcı deneyimi", image: "https://i.pravatar.cc/640?img=32" },
  { name: "Can Öztürk", role: "Mobil Uygulama Geliştirici", detail: "iOS, Android, çapraz platform", image: "https://i.pravatar.cc/640?img=68" },
  { name: "İpek Şahin", role: "Kalite & Operasyon", detail: "Test süreçleri, teslimat planı", image: "https://i.pravatar.cc/640?img=44" },
];

export function TeamGrid({ limit }: { limit?: number }) {
  return <div className={styles.grid}>
    {team.slice(0, limit).map((member) => (
      <article className={styles.card} key={member.name}>
        <img className={styles.image} src={member.image} alt={`${member.name} portre fotoğrafı`} loading="lazy" />
        <div className={styles.body}>
          <p className={styles.role}>{member.role}</p>
          <h3>{member.name}</h3>
          <p className={styles.detail}>{member.detail}</p>
        </div>
      </article>
    ))}
  </div>;
}
