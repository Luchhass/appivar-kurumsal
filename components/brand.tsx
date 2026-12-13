import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import styles from "./brand.module.css";

export function Brand({ ink = true }: { ink?: boolean }) {
  return (
    <Link className={styles.brand} href="/" aria-label={`${site.name} ana sayfa`}>
      <Image src={ink ? "/logo-icon-ink.png" : "/logo-icon.png"} width={32} height={32} alt="" />
      <span>{site.name.toUpperCase()}</span>
    </Link>
  );
}
