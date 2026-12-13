import Image from "next/image";
import type { Project } from "@/content/projects";
import styles from "./project-preview.module.css";

type PreviewProps = {
  project: Project;
  eager?: boolean;
  compact?: boolean;
};

export function ProjectPreview({ project, eager = false, compact = false }: PreviewProps) {
  const mobile = project.links.some(({ platform }) => platform !== "web");

  return (
    <div className={styles.preview} data-preview={mobile ? "phone" : "browser"} data-compact={compact} aria-hidden="true">
      <div className={mobile ? styles.phone : styles.browser}>
        <div className={styles.screen}>
          <div className={styles.photo}>
            <Image
              src={project.image}
              alt=""
              fill
              sizes={compact
                ? (mobile ? "7rem" : "15rem")
                : (mobile ? "(min-width: 64rem) 12rem, (max-width: 48rem) 44vw, 18rem" : "(max-width: 48rem) 80vw, 32vw")}
              loading={eager ? "eager" : "lazy"}
            />
          </div>
        </div>
        {mobile && <div className={styles.placeholder}><span /><span /><span /></div>}
      </div>
    </div>
  );
}
