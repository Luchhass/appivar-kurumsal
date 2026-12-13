import type { Tone } from "./palette";

export type ProjectDestination = {
  platform: "web" | "appStore" | "googlePlay";
  href: string;
};

export type Project = {
  slug: string;
  name: string;
  image: string;
  tone: Tone;
  category: string;
  headline: string;
  summary: string;
  description: string;
  links: readonly [ProjectDestination, ...ProjectDestination[]];
};

// Temporary destinations until individual product URLs are available.
const website: ProjectDestination = { platform: "web", href: "https://www.google.com/" };
const appStore: ProjectDestination = { platform: "appStore", href: "https://apps.apple.com/" };
const googlePlay: ProjectDestination = { platform: "googlePlay", href: "https://play.google.com/store" };

export const projects: readonly Project[] = [
  {
    slug: "rezivar",
    name: "Rezivar",
    image: "/projects/rezivar.webp",
    tone: "clay",
    category: "Restoran siparişi",
    headline: "Restoranlar İçin Hızlı Sipariş:",
    summary: "Restoranınızda müşterilerinizin sıra beklemeden sipariş vermesini ve istedikleri saatte teslim almasını sağlayın.",
    description:
      "Rezivar ile restoran deneyimini dijitalleştirin. Müşterilerinize sıra beklemeden sipariş verme ve istedikleri saatte teslim alma özgürlüğü sunun.",
    links: [appStore, googlePlay],
  },
  {
    slug: "ivmedu",
    name: "ivmedu",
    image: "/projects/ivmedu.webp",
    tone: "blue",
    category: "Eğitim platformu",
    headline: "Eğitimin Yeni Boyutu:",
    summary: "Yapay zekâ analizleriyle geliştireceğiniz konuları belirleyin, kişisel çalışma planınızla sınava hazırlanın.",
    description:
      "Yapay zekâ analizleriyle hangi konularda daha fazla çalışmanız gerektiğini keşfedin. Size özel çalışma planlarıyla sınava hazırlanın.",
    links: [appStore, googlePlay],
  },
  {
    slug: "uptovera",
    name: "Uptovera",
    image: "/projects/uptovera.webp",
    tone: "teal",
    category: "Anket ve performans",
    headline: "Anket & Performans:",
    summary: "Anketleri ve geri bildirimleri yönetin, performans göstergelerini anlık olarak izleyin.",
    description:
      "İşletmelerin anketlerini, geri bildirimlerini ve anlık performans göstergelerini uçtan uca yönetebildiği kurumsal analiz platformu.",
    links: [website],
  },
  {
    slug: "rezipos",
    name: "Rezipos",
    image: "/projects/rezipos.webp",
    tone: "green",
    category: "Akıllı POS sistemi",
    headline: "İşletmeniz İçin Akıllı Kasa:",
    summary: "Tahsilat, stok takibi ve akıllı raporlamayı tek ekrandan yönetin.",
    description:
      "Tahsilat, stok takibi ve akıllı raporlama tek ekranda. Ödeme ve muhasebe işlerinizi bu ekran üzerinden takip edin.",
    links: [website],
  },
  {
    slug: "qr-menu",
    name: "QR Menü",
    image: "/projects/qr-menu.webp",
    tone: "gold",
    category: "Dijital menü",
    headline: "Masadaki dijital menünüz",
    summary: "Misafirleriniz masadaki QR kodu okutarak menüyü kendi telefonlarından incelesin.",
    description:
      "Misafirleriniz masadaki QR kodu okutarak menünüze kendi telefonlarından ulaşsın. Yiyecek ve içecekleri inceleyip sipariş vermeden önce seçimlerini yapsınlar.",
    links: [website],
  },
  {
    slug: "kurumsal-web",
    name: "Kurumsal Web",
    image: "/projects/kurumsal-web.webp",
    tone: "slate",
    category: "Web sitesi geliştirme",
    headline: "Markanızın dijital yüzü",
    summary: "İşletmenizi ve hizmetlerinizi mobil ve masaüstü ekranlara uyumlu bir web sitesiyle tanıtın.",
    description:
      "Ziyaretçilerinizin işletmenizi tanıyabileceği, hizmetlerinizi inceleyebileceği ve size ulaşabileceği bir site tasarlıyoruz. Her sayfayı hem telefona hem masaüstüne uyarlıyoruz.",
    links: [website],
  },
];
