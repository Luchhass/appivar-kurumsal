export const site = {
  name: "Appivar",
  description: "İşletmelerin günlük işlerini kolaylaştıran web ve mobil yazılım ürünleri geliştiriyoruz.",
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
