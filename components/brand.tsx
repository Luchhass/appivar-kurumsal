import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label={`${site.name} ana sayfa`}>
      <Image src="/logo-icon.png" width={32} height={32} alt="" />
      <span>appivar</span>
    </Link>
  );
}
