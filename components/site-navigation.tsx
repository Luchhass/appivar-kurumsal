"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/content/site";
import { Brand } from "./brand";

export function SiteNavigation() {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const header = nav.current?.closest("header");
    if (!header) return;

    const surfaces = document.querySelectorAll(".page-intro, .site-footer");
    const syncHeaderColor = () => {
      const line = header.getBoundingClientRect().height / 2;
      const onPrimary = [...surfaces].some((surface) => {
        const { top, bottom } = surface.getBoundingClientRect();
        return top <= line && bottom > line;
      });
      header.dataset.onPrimary = String(onPrimary);
    };

    syncHeaderColor();
    window.addEventListener("scroll", syncHeaderColor, { passive: true });
    window.addEventListener("resize", syncHeaderColor);
    return () => {
      window.removeEventListener("scroll", syncHeaderColor);
      window.removeEventListener("resize", syncHeaderColor);
    };
  }, [pathname]);

  return (
    <>
      <button className={`menu-toggle${open ? " is-open" : ""}`} type="button" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen((value) => !value)}>
        <span className="sr-only">Menüyü aç</span>
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
    <nav ref={nav} id="main-navigation" className={`site-nav${open ? " is-open" : ""}`} aria-label="Ana menü">
      <div className="mobile-menu-head"><Brand /></div>
      {navigation.map(({ href, label }) => (
        <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>
          {label}
        </Link>
      ))}
    </nav>
    </>
  );
}
