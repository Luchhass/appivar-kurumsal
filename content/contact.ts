export const contact = {
  title: "Nasıl yardımcı olabiliriz?",
  description: "Yeni bir ürün fikriniz ya da çözmek istediğiniz bir sorun varsa bize anlatın. İhtiyacınızı birlikte netleştirelim.",
  formTitle: "İletişim formu",
  emailLabel: "E-posta",
  phoneLabel: "Telefon",
  submit: "Mesajı gönder",
  submitting: "Gönderiliyor…",
} as const;

export const contactFields = [
  {
    name: "name",
    label: "Ad soyad",
    type: "text",
    autoComplete: "name",
    minLength: 2,
    maxLength: 100,
    error: "Adınızı ve soyadınızı 2 ile 100 karakter arasında girin.",
  },
  {
    name: "email",
    label: "E-posta",
    type: "email",
    autoComplete: "email",
    maxLength: 254,
    error: "Geçerli bir e-posta adresi girin.",
  },
  {
    name: "subject",
    label: "Konu",
    type: "text",
    autoComplete: "off",
    minLength: 3,
    maxLength: 140,
    error: "Konuyu 3 ile 140 karakter arasında girin.",
  },
  {
    name: "message",
    label: "Mesajınız",
    type: "textarea",
    minLength: 10,
    maxLength: 2_000,
    error: "Mesajınızı 10 ile 2.000 karakter arasında yazın.",
  },
] as const;

export type ContactFieldName = (typeof contactFields)[number]["name"];
