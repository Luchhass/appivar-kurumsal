import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ViewportSectionSnap } from "@/components/viewport-section-snap";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/barlow-condensed/900.css";
import "./styles/tokens.css";
import "./globals.css";
import "./styles/typography.css";

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="tr">
      {/* ColorZilla adds cz-shortcut-listen to the body before hydration. */}
      <body suppressHydrationWarning>
        <a className="skip-link" href="#icerik">İçeriğe geç</a>
        <SiteHeader />
        <main id="icerik" tabIndex={-1}>{children}</main>
        <ViewportSectionSnap />
        <SiteFooter />
      </body>
    </html>
  );
}
