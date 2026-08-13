export interface Feature {
  title: string;
  description: string;
  icon: "waves" | "trees" | "flame" | "clapperboard" | "coffee" | "car";
}

export const features: Feature[] = [
  {
    title: "Özel Havuz & Jakuzi",
    description:
      "Tesisimizdeki her ünitede size özel ısıtmalı havuz ve jakuzi bulunur. Kimseyle paylaşmadan, kendi ritminizde yüzün.",
    icon: "waves",
  },
  {
    title: "Doğa İçinde Huzur",
    description:
      "Samsun'un yeşil dokusuyla çevrili bungalovlarımız, şehrin gürültüsünden uzakta gerçek bir sakinlik sunar.",
    icon: "trees",
  },
  {
    title: "Şömine & Barbekü",
    description:
      "Serin akşamlarda elektrikli şöminenizin başında ısının, terasınızdaki barbekü köşesinde keyifli sofralar kurun.",
    icon: "flame",
  },
  {
    title: "Açık Hava Sineması",
    description:
      "Yıldızların altında, havuz kenarında film gecesi düzenleyin. Seçili ünitelerimizde açık hava sineması ekranı mevcuttur.",
    icon: "clapperboard",
  },
  {
    title: "Kahvaltı Servisi",
    description:
      "Sabahları taze ve yöresel lezzetlerle hazırlanan kahvaltımız, tercihe göre terasınızda ya da açık büfede sizi bekler.",
    icon: "coffee",
  },
  {
    title: "Geniş Otopark",
    description:
      "Tesis içinde güvenli ve geniş otopark alanı ile aracınızı rahatça bırakıp tatilinize odaklanabilirsiniz.",
    icon: "car",
  },
];
