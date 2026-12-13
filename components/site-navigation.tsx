import Link from "next/link";
import { useRef, useState } from "react";
import { navigation } from "@/content/site";
import styles from "./site-header.module.css";

export function SiteNavigation({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <nav
      aria-label="Ana menü"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        ref={toggle}
        className={styles.toggle}
        type="button"
        aria-expanded={open}
        aria-controls="main-navigation"
        aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d={open ? "M5 5l14 14M19 5 5 19" : "M2 5h20M2 12h20M2 19h20"} stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
      <div id="main-navigation" className={styles.links} data-open={open}>
        {navigation.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
