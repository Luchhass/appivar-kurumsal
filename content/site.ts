export const site = {
  name: "Appivar",
  email: "info@appivar.com",
  phone: "+90 534 035 71 98",
  phoneHref: "tel:+905340357198",
  foundingYear: 2026,
} as const;

export const navigation = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/ekibimiz", label: "Ekibimiz" },
  { href: "/projelerimiz", label: "Projelerimiz" },
  { href: "/iletisim", label: "İletişim" },
] as const;

export const about = {
  story:
    "Appivar, 2026 yılında küçük bir ekiple kuruldu. Restoran siparişinden eğitim ve işletme yönetimine kadar farklı alanlarda ürün geliştiriyoruz. Her projede teknolojiyi insanların ve işletmelerin günlük işlerini kolaylaştırmak için kullanıyoruz.",
  mission:
    "İşletmelere değer katan, toplumsal faydayı gözeten dijital ürünler geliştirmek. Bunu yaparken etik, çevreye duyarlı ve sürdürülebilir bir yaklaşım izliyoruz.",
  vision:
    "Mobil ve web teknolojileriyle işletmelerin dijital ihtiyaçlarını bir arada karşılamak. Kullanıcı deneyimini merkeze alan ürünlerle müşterilerimizin büyümesine katkı sunmayı ve küresel pazarda rekabet edebilen bir teknoloji şirketi olmayı hedefliyoruz.",
} as const;

export type Project = {
  slug: string;
  image?: string;
  name: string;
  category: string;
  description: string;
};

export const projects: readonly Project[] = [
  {
    slug: "rezivar",
    image: "/projects/rezivar.webp",
    name: "Rezivar",
    category: "Restoran siparişi",
    description:
      "Restoran müşterileri sıra beklemeden sipariş verir ve siparişlerini seçtikleri saatte gelip teslim alır.",
  },
  {
    slug: "ivmedu",
    image: "/projects/ivmedu.webp",
    name: "ivmedu",
    category: "Eğitim platformu",
    description:
      "Öğrenciler yapay zekâ desteğiyle eksik konularını belirler, kişisel çalışma planları oluşturur ve sınav simülasyonlarıyla ilerlemelerini takip eder.",
  },
  {
    slug: "uptovera",
    image: "/projects/uptovera.webp",
    name: "Uptovera",
    category: "Anket ve performans",
    description:
      "İşletmeler çok katılımcılı anketlerini ve geri bildirimlerini yönetir, performans göstergelerini anlık olarak izler.",
  },
  {
    slug: "rezipos",
    image: "/projects/rezipos.webp",
    name: "Rezipos",
    category: "Akıllı POS sistemi",
    description:
      "Tahsilat, stok takibi ve raporlama tek ekranda birleşir. İşletmeler ödeme ve muhasebe süreçlerini buradan takip eder.",
  },
  {
    slug: "qr-menu",
    image: "/projects/qr-menu.webp",
    name: "QR Menü",
    category: "Dijital menü",
    description:
      "Restoran müşterileri QR kodu okutarak menüye telefonlarından ulaşır.",
  },
  {
    slug: "kurumsal-web",
    image: "/projects/kurumsal-web.webp",
    name: "Kurumsal Web",
    category: "Web sitesi geliştirme",
    description:
      "İşletmelerin kendilerini ve hizmetlerini tanıtabileceği, ihtiyaçlarına özel web siteleri geliştiriyoruz.",
  },
];
