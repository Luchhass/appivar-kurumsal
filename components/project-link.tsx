import Link from "next/link";
import type { Project, ProjectDestination } from "@/content/projects";
import styles from "./project-link.module.css";

const labels = {
  web: "Web sitesine git",
  appStore: "App Store",
  googlePlay: "Google Play",
};

function PlatformIcon({ platform }: Pick<ProjectDestination, "platform">) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {platform === "web" && (
        <path d="M5 19 19 5M6 5h13v13" fill="none" stroke="currentColor" strokeWidth="2" />
      )}
      {platform === "appStore" && (
        <path d="M17.1 1c.1 1.3-.5 2.7-1.3 3.6-.9 1-2.2 1.7-3.5 1.6-.1-1.3.5-2.6 1.3-3.5A5.5 5.5 0 0 1 17.1 1Zm3.5 7.1a5 5 0 0 0-2.5 4.3c0 2.2 1.4 3.8 3.1 4.5-.4 1.2-1 2.5-1.9 3.7-.9 1.3-1.9 2.3-3.3 2.3s-1.9-.9-3.9-.9c-1.9 0-2.5.9-3.8.9-1.4 0-2.5-1.3-3.4-2.6C2.5 17 1 11.7 3.4 8.4a5.7 5.7 0 0 1 4.9-2.5c1.6 0 2.9 1 3.9 1s2.8-1.2 4.7-1a5 5 0 0 1 3.7 2.2Z" />
      )}
      {platform === "googlePlay" && (
        <path d="M3.2 2.6 12.6 12l-9.4 9.4a2 2 0 0 1-.3-1V3.6c0-.4.1-.7.3-1Zm1.1-.8L15.9 8.3l-2.4 2.7L4.3 1.8Zm9.2 11.2 2.5 2.6-11.7 6.6 9.2-9.2Zm1-1 2.7-3 3.5 2a1.2 1.2 0 0 1 0 2l-3.5 2-2.7-3Z" />
      )}
    </svg>
  );
}

export function ProjectActions({ project, compact = false }: { project: Project; compact?: boolean }) {
  const website = project.links.find(({ platform }) => platform === "web");

  return (
    <div className={styles.actions} data-compact={compact} role="group" aria-label={`${project.name} bağlantıları`}>
      {compact && (
        <Link className="text-link" href={website?.href ?? `/projelerimiz#${project.slug}`}>
          Projeyi incele <span aria-hidden="true">↗</span>
        </Link>
      )}
      {project.links.map(({ platform, href }) => {
        if (compact && platform === "web") return null;
        return (
          <a
            key={platform}
            className={compact ? styles.icon : "button"}
            href={href}
            aria-label={`${project.name} · ${labels[platform]}`}
          >
            <PlatformIcon platform={platform} />
            {!compact && labels[platform]}
          </a>
        );
      })}
    </div>
  );
}
