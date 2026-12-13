import type { ReactNode } from "react";
import type { Tone } from "@/content/palette";
import styles from "./section.module.css";

type SectionProps = {
  id?: string;
  labelledBy: string;
  title?: string;
  action?: ReactNode;
  variant?: "content" | "hero" | "intro";
  surface?: "paper" | "soft" | "brand";
  tone?: Tone;
  className?: string;
  children: ReactNode;
};

export function Section({
  id,
  labelledBy,
  title,
  action,
  variant = "content",
  surface = "paper",
  tone,
  className = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-section={variant}
      data-surface={surface}
      data-tone={tone}
      className={`${styles.section} ${className}`}
    >
      {title && (
        <div className={styles.heading}>
          <h2 id={labelledBy}>{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
