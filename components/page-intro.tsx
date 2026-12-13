import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { Section } from "./section";
import styles from "./page-intro.module.css";

type PageIntroProps = {
  title: string;
  description: string;
  secondLine?: string;
  image?: StaticImageData;
  actions?: ReactNode;
};

export function PageIntro({ title, secondLine, description, image, actions }: PageIntroProps) {
  return (
    <Section
      labelledBy="page-heading"
      variant={image ? "hero" : "intro"}
      surface="brand"
      className={styles.intro}
    >
      {image && (
        <div className={styles.background} aria-hidden="true">
          <Image src={image} alt="" preload unoptimized />
        </div>
      )}
      <h1 id="page-heading">
        {title}
        {secondLine && <span> {secondLine}</span>}
      </h1>
      <p className="lead">{description}</p>
      {actions && <div className="actions">{actions}</div>}
    </Section>
  );
}
