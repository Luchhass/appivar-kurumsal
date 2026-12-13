import type { Tone } from "./palette";

export const about = [
  {
    title: "Hikâyemiz",
    text: "Appivar, 2026 yılında küçük bir ekiple kuruldu. Restoran siparişinden eğitim ve işletme yönetimine kadar farklı alanlarda ürün geliştiriyoruz. Her projede teknolojiyi insanların ve işletmelerin günlük işlerini kolaylaştırmak için kullanıyoruz.",
  },
  {
    title: "Misyonumuz",
    text: "İşletmelere değer katan, toplumsal faydayı gözeten dijital ürünler geliştirmek. Bunu yaparken etik, çevreye duyarlı ve sürdürülebilir bir yaklaşım izliyoruz.",
  },
  {
    title: "Vizyonumuz",
    text: "Mobil ve web teknolojileriyle işletmelerin dijital ihtiyaçlarını bir arada karşılamak. Kullanıcı deneyimini merkeze alan ürünlerle müşterilerimizin büyümesine katkı sunmayı ve küresel pazarda rekabet edebilen bir teknoloji şirketi olmayı hedefliyoruz.",
  },
] as const;

type Member = {
  name: string;
  role: string;
  detail: string;
  tone: Tone;
};

export const team: readonly Member[] = [
  { name: "Deniz Aras", role: "Kurucu & Ürün Stratejisi", detail: "Ürün vizyonu, iş geliştirme", tone: "teal" },
  { name: "Selin Kaya", role: "Kıdemli Frontend Geliştirici", detail: "Web deneyimleri, tasarım sistemleri", tone: "blue" },
  { name: "Mert Yılmaz", role: "Backend Geliştirici", detail: "API mimarileri, veri altyapısı", tone: "green" },
  { name: "Ece Demir", role: "Ürün Tasarımcısı", detail: "Araştırma, kullanıcı deneyimi", tone: "purple" },
  { name: "Can Öztürk", role: "Mobil Uygulama Geliştirici", detail: "iOS, Android, çapraz platform", tone: "clay" },
  { name: "İpek Şahin", role: "Kalite & Operasyon", detail: "Test süreçleri, teslimat planı", tone: "gold" },
];

type Service = {
  title: string;
  description: string;
  icon: string;
  tone: Tone;
};

export const services: readonly Service[] = [
  {
    title: "Web geliştirme",
    description: "Markanıza özel, mobil ve masaüstüne uyumlu web siteleri geliştiriyoruz. Ziyaretçilerin aradıkları hizmeti kolayca bulması için sayfaları düzenliyoruz.",
    icon: "M3 4h18v13H3zM8 21h8m-4-4v4M3 7h18",
    tone: "teal",
  },
  {
    title: "Uygulama geliştirme",
    description: "Sipariş, anket ve iş takibi gibi günlük süreçler için ekibinizin çalışma biçimine uygun yazılımlar geliştiriyoruz.",
    icon: "m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18",
    tone: "blue",
  },
  {
    title: "Mobil uygulamalar",
    description: "Müşterilerinizin ürün ve hizmetlerinize telefondan ulaşması ve işlemlerini kolayca tamamlaması için iOS ve Android uygulamaları tasarlıyoruz.",
    icon: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 16h2M10 5h4",
    tone: "green",
  },
  {
    title: "Teknik SEO",
    description: "Sayfaların yüklenme hızını ve site yapısını iyileştiriyoruz. Arama motorlarının içeriğinize erişmesini zorlaştıran teknik sorunları gideriyoruz.",
    icon: "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-2 4 6 6M7 11l2-2 2 1 2-2",
    tone: "clay",
  },
  {
    title: "Arayüz ve kullanıcı deneyimi",
    description: "Web ve mobil ürünlerde kullanıcıların ihtiyaçlarını araştırıyor, aradıkları bilgiye kolayca ulaşabilecekleri ekranlar ve işlem adımları tasarlıyoruz.",
    icon: "M3 4h18v16H3zM3 8h18M9 8v12m3-9h6m-6 3h4",
    tone: "purple",
  },
  {
    title: "QR menü çözümleri",
    description: "Restoran menülerinizi telefon ekranlarına uyarlıyoruz. Misafirleriniz masadaki QR kodu okutarak menüyü kendi cihazlarında inceleyebiliyor.",
    icon: "M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h2v2h4m-6 4h2m4-6v6",
    tone: "gold",
  },
];
