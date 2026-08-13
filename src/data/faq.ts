export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "Giriş ve çıkış saatleri nedir?",
    answer:
      "Giriş saatimiz 14:00, çıkış saatimiz 12:00'dir. Erken giriş ve geç çıkış talepleriniz için lütfen WhatsApp üzerinden bizimle iletişime geçin, müsaitlik durumuna göre ayarlama yapmaktan memnuniyet duyarız.",
  },
  {
    question: "Evcil hayvan kabul ediyor musunuz?",
    answer:
      "Seçili ünitelerimizde küçük ve orta boy evcil dostlarınızı ağırlayabiliyoruz. Rezervasyon öncesi mutlaka bizi bilgilendirin, size uygun üniteyi önerelim.",
  },
  {
    question: "Kahvaltı konaklamaya dahil mi?",
    answer:
      "Evet, tüm rezervasyonlarımıza kahvaltı dahildir. King Suit ve Premium ünitelerde kahvaltı isteğe bağlı olarak terasınıza servis edilebilir, Standart ünitelerde açık büfe olarak sunulur.",
  },
  {
    question: "Havuzlar ısıtmalı mı?",
    answer:
      "Evet, tüm özel havuzlarımız ve jakuzilerimiz ısıtma sistemine sahiptir. Yılın her mevsimi keyifle kullanabilirsiniz, sadece rezervasyon sırasında bize haber vermeniz yeterli.",
  },
  {
    question: "İptal ve değişiklik koşulları nelerdir?",
    answer:
      "Giriş tarihinden 7 gün öncesine kadar yapılan iptallerde ücret iadesi yapılır. Daha yakın tarihli iptallerde konaklama bedelinin bir kısmı kesinti olarak uygulanabilir. Detaylar için WhatsApp'tan bize ulaşabilirsiniz.",
  },
  {
    question: "Ödeme nasıl yapılıyor?",
    answer:
      "Rezervasyonunuzu WhatsApp üzerinden onayladıktan sonra ödeme, tesise girişte nakit veya kredi kartı ile yapılabilir. Online ön ödeme sistemimiz bulunmamaktadır.",
  },
  {
    question: "Tesise nasıl ulaşabilirim?",
    answer:
      "Tesisimiz Samsun 19 Mayıs ilçesi Dereköy Mahallesi'nde yer almaktadır. Samsun şehir merkezine yaklaşık 40 dakika mesafededir. Detaylı yol tarifi için rezervasyon sonrası size konum bilgisi gönderiyoruz.",
  },
  {
    question: "Bungalovlarda sigara içilebilir mi?",
    answer:
      "Ünitelerimizin iç mekanları sigara içilmeyen alanlardır. Teraslarda ve dış mekanlarda sigara içimine izin verilmektedir.",
  },
];
