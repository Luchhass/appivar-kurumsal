"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Brand } from "./brand";
import { SiteNavigation } from "./site-navigation";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const content = document.querySelectorAll<HTMLElement>(
      ":is(main, footer) :is(h1, h2, h3, p, a, label, input:not([tabindex='-1']), textarea, button)",
    );
    let clipped = new Set<HTMLElement>();
    let frame = 0;

    const update = () => {
      frame = 0;
      const headerBottom = header.getBoundingClientRect().bottom;
      const areas = Array.from(header.children, (item) => item.getBoundingClientRect());
      const next = new Map<HTMLElement, number>();

      for (const item of content) {
        const rect = item.getBoundingClientRect();
        if (!rect.width || rect.bottom <= 0 || rect.top >= headerBottom) continue;

        const overlapsHeader = areas.some((area) =>
          rect.left < area.right && rect.right > area.left
        );
        if (overlapsHeader) {
          next.set(item, headerBottom - rect.top);
        }
      }

      for (const item of clipped) {
        if (!next.has(item)) item.style.removeProperty("--header-cutoff");
      }
      for (const [item, cutoff] of next) {
        item.style.setProperty("--header-cutoff", `${cutoff}px`);
      }
      clipped = new Set(next.keys());
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
      for (const item of clipped) item.style.removeProperty("--header-cutoff");
    };
  }, [pathname]);

  return (
    <header ref={headerRef} className={styles.header}>
      <Brand />
      <SiteNavigation key={pathname} pathname={pathname} />
    </header>
  );
}
