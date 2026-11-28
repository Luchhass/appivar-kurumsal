import Image from "next/image";
import type { Project } from "@/content/site";
import styles from "./project-list.module.css";

export function ProjectList({ items }: { items: readonly Project[] }) {
  return (
    <ul className={styles.list} role="list">
      {items.map(({ slug, image, name, category, description }) => (
        <li className={styles.card} id={slug} key={slug}>
          {image && (
            <div className={styles.media}>
              <Image src={image} alt="" fill sizes="(min-width: 64rem) 28vw, (min-width: 40rem) 46vw, 100vw" unoptimized />
            </div>
          )}
          <div className={styles.body}>
            <p className={styles.category}>{category}</p>
            <h3 className={styles.name}>{name}</h3>
            <p className={styles.description}>{description}</p>
            <div className={styles.actions}>
              <a className={styles.detailLink} href={`#${slug}`}>Projeyi incele <span aria-hidden="true">↗</span></a>
              <div className={styles.stores} aria-label="Mağaza bağlantıları">
                <a href="https://apps.apple.com/" target="_blank" rel="noreferrer" aria-label="App Store">
                  <img src="https://cdn.simpleicons.org/apple" alt="" />
                </a>
                <a href="https://play.google.com/store" target="_blank" rel="noreferrer" aria-label="Google Play">
                  <img src="https://cdn.simpleicons.org/googleplay" alt="" />
                </a>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
