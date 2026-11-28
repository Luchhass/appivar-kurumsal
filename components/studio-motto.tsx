import styles from "./studio-motto.module.css";

export function StudioMotto() {
  return (
    <section className={`screen ${styles.section}`} aria-labelledby="studio-motto-title">
      <div className={`shell ${styles.inner}`}>
        <p className={styles.eyebrow}>Appivar Studios</p>
        <p className={styles.description} id="studio-motto-title">Geleceği birlikte inşa ediyoruz. Hızlı, güvenilir ve uzmanlığımızla şekillenen modern dijital ürünler geliştiriyoruz.</p>
      </div>
    </section>
  );
}
