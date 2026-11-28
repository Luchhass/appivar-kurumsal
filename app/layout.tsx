import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource/barlow-condensed/800.css";
import "./globals.css";

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="tr">
      <body suppressHydrationWarning>
        <a className="skip-link" href="#icerik">İçeriğe geç</a>
        <SiteHeader />
        <main id="icerik" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
