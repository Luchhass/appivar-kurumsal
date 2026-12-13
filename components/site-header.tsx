"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Brand } from "./brand";
import { SiteNavigation } from "./site-navigation";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [overIntro, setOverIntro] = useState(true);

  useEffect(() => {
    const intro = document.querySelector('main [data-section="hero"], main [data-section="intro"]');
    const observer = new IntersectionObserver(
      ([entry]) => setOverIntro(entry.intersectionRatio > 0),
      { threshold: .001 },
    );
    if (intro) observer.observe(intro);

    const updateScroll = () => setScrolled(window.scrollY > 8);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScroll);
    };
  }, [pathname]);

  return (
    <header className={styles.header} data-scrolled={scrolled}>
      <Brand ink={overIntro} />
      <SiteNavigation key={pathname} pathname={pathname} />
    </header>
  );
}
