import heroImage from "@/public/images/heroes/appivar-glass.webp";

export const home = {
  intro: {
    title: "Geleceği Birlikte",
    secondLine: "İnşa Ediyoruz",
    description: "Modern teknolojilerle markanızı büyütüyor, günlük işlerinizi kolaylaştıran ürünler geliştiriyoruz.",
    image: heroImage,
  },
  motto: {
    title: "Appivar Studios",
    text: [
      { text: "Geleceği ", accent: null },
      { text: "birlikte", accent: true },
      { text: " inşa ediyoruz. Hızlı, güvenilir ve uzmanlığımızla şekillenen ", accent: null },
      { text: "modern dijital ürünler", accent: true },
      { text: " geliştiriyoruz.", accent: null },
    ],
  },
  featured: {
    title: "Öne çıkan projeler",
    explore: "Projeleri inceleyin",
    all: "Tüm projeler",
    contact: "İletişime geçin",
  },
  approach: {
    title: "Nasıl çalışıyoruz?",
    priorities: [
      {
        title: "Hız her adımda önemli",
        description: "Hızlı açılan ekranlar ve kısa işlem akışları tasarlıyoruz. Ürününüzü küçük adımlarla geliştirerek çalışan parçaları erkenden görmenizi sağlıyoruz.",
      },
      {
        title: "Güvenilirlik",
        description: "Kritik işlemleri ve olası hata durumlarını yayına çıkmadan ele alıyoruz. Böylece günlük işleriniz daha öngörülebilir ilerliyor.",
      },
      {
        title: "Uzmanlık",
        description: "Tasarım ve yazılımı birlikte ele alıyor, teknoloji seçimlerini ürününüzün ve kullanıcılarınızın ihtiyaçlarına göre yapıyoruz.",
      },
    ],
  },
} as const;

export const intros = {
  about: {
    title: "Hakkımızda",
    description: "2026’da küçük bir ekiple başladık. Farklı sektörler için yazılım ürünleri geliştiriyoruz.",
  },
  team: {
    title: "Ekibimiz",
    description: "İşletmelerin günlük ihtiyaçlarına yazılımla çözüm üreten küçük ve çevik bir ekibiz.",
  },
  projects: {
    title: "Projelerimiz",
    description: "Restoran, eğitim ve işletme yönetimi için geliştirdiğimiz ürünleri yakından tanıyın.",
  },
  contact: {
    title: "İletişim",
    description: "Projenizi, sorunuzu ya da iş birliği fikrinizi bizimle paylaşın.",
  },
} as const;

export const sectionTitles = {
  about: "Hikâyemiz ve yaklaşımımız",
  services: "Hizmetlerimiz",
  team: "Ekip üyeleri",
} as const;
