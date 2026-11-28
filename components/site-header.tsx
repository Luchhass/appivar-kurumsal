import { Brand } from "./brand";
import { SiteNavigation } from "./site-navigation";

export function SiteHeader() {
  return (
    <header className="site-header" data-on-primary="true" suppressHydrationWarning>
      <div className="shell header-inner">
        <Brand />
        <SiteNavigation />
      </div>
    </header>
  );
}
