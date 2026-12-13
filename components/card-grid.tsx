import type { ReactNode } from "react";
import type { Tone } from "@/content/palette";
import styles from "./card-grid.module.css";

type GridProps = {
  columns?: 3 | 4;
  children: ReactNode;
};

export function CardGrid({ columns = 3, children }: GridProps) {
  return (
    <ul className={styles.grid} data-columns={columns} role="list">
      {children}
    </ul>
  );
}

type CardProps = {
  id?: string;
  tone: Tone;
  tinted?: boolean;
  className?: string;
  media?: ReactNode;
  children: ReactNode;
};

export function Card({ id, tone, tinted, className, media, children }: CardProps) {
  return (
    <li id={id} className={className ? `${styles.card} ${className}` : styles.card} data-tone={tone} data-tinted={tinted}>
      {media}
      <div className={styles.body}>{children}</div>
    </li>
  );
}
