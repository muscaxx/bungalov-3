export type RoomCategory = "King Suit" | "Premium" | "Standart";

export interface Room {
  slug: string;
  name: string;
  category: RoomCategory;
  capacity: number;
  size: number; // m2
  pricePerNight: number; // TL
  tagline: string;
  description: string;
  amenities: string[];
  images: string[];
}

export const rooms: Room[] = [
  {
    slug: "king-suit-4",
    name: "King Suit 4",
    category: "King Suit",
    capacity: 4,
    size: 85,
    pricePerNight: 8900,
    tagline: "Özel havuzu ve panoramik doğa manzarasıyla en geniş ailenize özel bungalov.",
    description:
      "King Suit 4, Palmiye Suit Bungalov'un amiral gemisi ünitesidir. Geniş oturma alanı, elektrikli şömine, tam donanımlı mutfak ve ısıtmalı özel havuzuyla dört kişilik aileler ya da arkadaş gruplarının konforlu bir kaçamak yapması için tasarlandı. Ahşap teras, açık hava sineması ekranına ve barbekü köşesine doğrudan bakar; akşamları yıldızların altında keyifli bir sinema gecesi kurgulayabilirsiniz. Jakuzi bölümü hem iç mekanda hem dış terasta konumlandırılmış özel bir alanda yer alır.",
    amenities: [
      "ÖZEL HAVUZ",
      "JAKUZİ",
      "ELEKTRİKLİ ŞÖMİNE",
      "2 KİŞİLİK KAHVALTI",
      "AÇIK HAVA SİNEMASI",
      "BARBEKÜ",
      "MİNİ BAR",
      "AÇIK BÜFE",
    ],
    images: [
      "photo-1610641818989-c2051b5e2cfd",
      "photo-1602343168117-bb8ffe3e2e9f",
      "photo-1540518614846-7eded433c457",
      "photo-1615529182904-14819c35db37",
      "photo-1584622650111-993a426fbf0a",
    ],
  },
  {
    slug: "king-suit-3",
    name: "King Suit 3",
    category: "King Suit",
    capacity: 3,
    size: 72,
    pricePerNight: 7400,
    tagline: "Üç kişilik konaklamalar için sıcak ahşap dokuları ve özel jakuzisiyle öne çıkan suit.",
    description:
      "King Suit 3, çift ile birlikte seyahat eden misafirler ya da küçük aileler için özenle tasarlandı. Geniş cam cepheler doğal ışığı içeri taşırken, teras boyunca uzanan özel havuz ve jakuzi bölümü tam bir tatil hissi sunar. Odanın iç mekanında elektrikli şömine, rattan detaylı oturma köşesi ve mini bar bulunur. Sabahları kahvaltınızı terasta, doğanın içinde yapabilirsiniz.",
    amenities: [
      "ÖZEL HAVUZ",
      "JAKUZİ",
      "ELEKTRİKLİ ŞÖMİNE",
      "2 KİŞİLİK KAHVALTI",
      "BARBEKÜ",
      "MİNİ BAR",
    ],
    images: [
      "photo-1596178065887-1198b6148b2b",
      "photo-1613977257363-707ba9348227",
      "photo-1522708323590-d24dbb6b0267",
      "photo-1618221195710-dd6b41faaea6",
      "photo-1621293954908-907159247fc8",
    ],
  },
  {
    slug: "premium-2",
    name: "Premium 2",
    category: "Premium",
    capacity: 2,
    size: 58,
    pricePerNight: 6200,
    tagline: "Çiftler için tasarlanmış, özel havuzlu ve romantik bir kaçış noktası.",
    description:
      "Premium 2, balayı çiftlerinden yıl dönümü kutlamasına gelen misafirlere kadar geniş bir kitlenin favorisidir. Sıcak tonlardaki iç mekan tasarımı, özel havuzu ve teras jakuzisiyle mahremiyet sunar. Akşamları barbekü köşesinde küçük bir sofra kurabilir, gün batımını havuz kenarından izleyebilirsiniz. Oda içinde mini bar ve sabah kahvaltısı iki kişilik olarak servis edilir.",
    amenities: [
      "ÖZEL HAVUZ",
      "JAKUZİ",
      "2 KİŞİLİK KAHVALTI",
      "BARBEKÜ",
      "MİNİ BAR",
    ],
    images: [
      "photo-1551882547-ff40c63fe5fa",
      "photo-1582268611958-ebfd161ef9cf",
      "photo-1505693416388-ac5ce068fe85",
      "photo-1554995207-c18c203602cb",
      "photo-1604709177225-055f99402ea3",
    ],
  },
  {
    slug: "premium-1",
    name: "Premium 1",
    category: "Premium",
    capacity: 2,
    size: 50,
    pricePerNight: 5600,
    tagline: "Kompakt ama konforlu, tek başına ya da çiftler için ideal doğa kaçamağı.",
    description:
      "Premium 1, yalnız seyahat eden ya da sakin bir hafta sonu arayan çiftler için tasarlandı. Özel jakuzisi ve terasa açılan oturma alanıyla küçük ama sıcak bir konaklama deneyimi sunar. Kahvaltınız açık büfe olarak ana tesiste servis edilir; dilerseniz odanıza da getirilebilir.",
    amenities: [
      "JAKUZİ",
      "AÇIK BÜFE",
      "MİNİ BAR",
      "BARBEKÜ",
    ],
    images: [
      "photo-1613490493576-7fde63acd811",
      "photo-1600585154340-be6161a56a0c",
      "photo-1571896349842-33c89424de2d",
      "photo-1512917774080-9991f1c4c750",
      "photo-1424847651672-bf20a4b0982b",
    ],
  },
  {
    slug: "standart-2",
    name: "Standart 2",
    category: "Standart",
    capacity: 2,
    size: 42,
    pricePerNight: 4200,
    tagline: "Ekonomik ama şık; doğayla iç içe iki kişilik konfor.",
    description:
      "Standart 2, bütçe dostu fiyatına rağmen Palmiye Suit deneyiminin tüm sıcaklığını yaşatır. Ahşap dokulu iç mekan, ferah yatak alanı ve dış mekanda küçük bir oturma köşesi sunar. Açık büfe kahvaltı ve barbekü alanına yürüme mesafesindedir.",
    amenities: ["AÇIK BÜFE", "MİNİ BAR", "BARBEKÜ"],
    images: [
      "photo-1564501049412-61c2a3083791",
      "photo-1600607688969-a5bfcd646154",
      "photo-1590490360182-c33d57733427",
      "photo-1560448204-e02f11c3d0e2",
      "photo-1414235077428-338989a2e8c0",
    ],
  },
  {
    slug: "standart-1",
    name: "Standart 1",
    category: "Standart",
    capacity: 1,
    size: 34,
    pricePerNight: 3400,
    tagline: "Tek başına doğaya kaçmak isteyenler için sade ve huzurlu bir seçenek.",
    description:
      "Standart 1, yalnız seyahat edenler ya da kısa süreli molalar için tasarlanmış en kompakt ünitemizdir. Sade ama şık iç mekanı, rahat yatağı ve doğaya bakan küçük terasıyla huzurlu bir konaklama sunar. Açık büfe kahvaltı ana tesiste servis edilir.",
    amenities: ["AÇIK BÜFE", "MİNİ BAR"],
    images: [
      "photo-1600607687939-ce8a6c25118c",
      "photo-1578683010236-d716f9a3f461",
      "photo-1493809842364-78817add7ffb",
      "photo-1600566753086-00f18fb6b3ea",
      "photo-1467003909585-2f8a72700288",
    ],
  },
];

export function getRoomBySlug(slug: string): Room | undefined {
  return rooms.find((room) => room.slug === slug);
}
