export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  body: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "samsunda-tropikal-tatil-rehberi",
    title: "Samsun'da Tropikal Bir Tatil Nasıl Planlanır?",
    excerpt:
      "Şehir hayatının koşuşturmasından uzaklaşıp Samsun'un yeşil doğasında tropikal bir kaçamak yapmak isteyenler için ipuçları derledik.",
    date: "2026-06-02",
    image: "photo-1610641818989-c2051b5e2cfd",
    body: [
      "Samsun, Karadeniz'in yeşil dokusuyla tropikal bir tatil deneyimini bir araya getiren nadir noktalardan biri. Şehir merkezine yakın olmasına rağmen doğayla iç içe bir kaçamak arayanlar için 19 Mayıs ilçesi çevresi son yılların gözde rotalarından.",
      "Palmiye Suit Bungalov gibi özel havuzlu tesisler, klasik otel konseptinin dışına çıkarak misafirlere mahremiyet ve doğa deneyimini bir arada sunuyor. Havuz kenarında güne başlamak, akşam barbekü eşliğinde gün batımını izlemek bu tatilin vazgeçilmezleri arasında.",
      "Tatilinizi planlarken en az iki gece kalmayı tercih edin; ilk gün tesise alışmak ve çevreyi keşfetmekle geçerken, ikinci gün tamamen dinlenmeye ayrılabilir.",
    ],
  },
  {
    slug: "ozel-havuzlu-bungalov-secerken-nelere-dikkat-edilmeli",
    title: "Özel Havuzlu Bungalov Seçerken Nelere Dikkat Edilmeli?",
    excerpt:
      "Özel havuzlu bir bungalov rezervasyonu yapmadan önce mutlaka kontrol etmeniz gereken kriterleri sizin için sıraladık.",
    date: "2026-05-18",
    image: "photo-1602343168117-bb8ffe3e2e9f",
    body: [
      "Özel havuzlu bir bungalov, standart bir otel odasından çok daha fazlasını vaat eder; ancak doğru seçim yapmak için birkaç kritere dikkat etmek gerekir.",
      "Öncelikle havuzun ısıtmalı olup olmadığını kontrol edin. Samsun gibi dört mevsim yaşanabilecek bir bölgede ısıtma sistemi, tatilinizin kalitesini doğrudan etkiler.",
      "İkinci olarak mahremiyet önemlidir; ünitenin terası ve havuz alanı komşu ünitelerden ne kadar ayrık, bunu mutlaka sorun. Son olarak kahvaltı ve barbekü gibi ek hizmetlerin konaklamaya dahil olup olmadığını netleştirin.",
    ],
  },
  {
    slug: "cift-kacamagi-icin-en-romantik-noktalar",
    title: "Çift Kaçamağı İçin En Romantik Noktalar",
    excerpt:
      "Yıl dönümü ya da sürpriz bir kaçamak planlıyorsanız, romantik atmosferi öne çıkan mekan seçimi için rehberimize göz atın.",
    date: "2026-04-27",
    image: "photo-1551882547-ff40c63fe5fa",
    body: [
      "Romantik bir kaçamak planlarken mekanın atmosferi kadar sunduğu deneyim de önemlidir. Özel jakuzi, şömine ve terasta yenen bir akşam yemeği bu deneyimi unutulmaz kılar.",
      "Palmiye Suit Bungalov'da Premium ve King Suit üniteleri, çiftlerin mahremiyetini ön planda tutan tasarımıyla öne çıkıyor. Akşam saatlerinde barbekü köşesinde küçük bir sofra kurup gün batımını izlemek, birçok misafirimizin favori anı.",
      "Sürpriz planlıyorsanız rezervasyon sırasında bizimle paylaşın; dekorasyon ve küçük detaylarla anınızı özel kılmak için elimizden geleni yaparız.",
    ],
  },
  {
    slug: "aile-ile-bungalov-tatilinde-cocuklar-icin-oneriler",
    title: "Aile ile Bungalov Tatilinde Çocuklar İçin Öneriler",
    excerpt:
      "Çocuklu ailelerin bungalov tatilini keyifli ve güvenli hale getirmek için pratik önerileri derledik.",
    date: "2026-03-11",
    image: "photo-1596178065887-1198b6148b2b",
    body: [
      "Çocuklu bir aile tatili planlarken güvenlik ve eğlence bir arada düşünülmeli. Özel havuzlu bungalovlar, kalabalık halka açık havuzlara kıyasla çocuklar için daha kontrollü bir ortam sunar.",
      "King Suit 4 gibi geniş üniteler, ailelerin rahatça hareket edebileceği oturma alanları ve açık hava sineması imkânıyla çocuklara özel bir tatil deneyimi yaşatır.",
      "Barbekü akşamları ve terasta kurulan oyun köşeleri, çocukların doğayla vakit geçirmesi için harika fırsatlar sunar. Rezervasyon sırasında çocuk yaşlarını bizimle paylaşırsanız, size en uygun üniteyi önerebiliriz.",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
