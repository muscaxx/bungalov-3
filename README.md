# Palmiye Suit Bungalov

Samsun'da her ünitesinde özel havuz ve jakuzi bulunan tropikal temalı butik
bungalov tesisi için Next.js 16 (App Router) ile geliştirilmiş tanıtım ve
rezervasyon sitesi. Rezervasyonlar online ödeme almadan, WhatsApp üzerinden
yönlendirme ile alınır.

## Teknolojiler

- Next.js 16 (App Router, Server Components)
- TypeScript (strict)
- Tailwind CSS v4
- lucide-react (ikonlar)
- `next/font/google`: Poppins (başlıklar) + Outfit (gövde), `latin-ext` destekli

## Geliştirme

```bash
npm install
npm run dev
```

Uygulama **http://localhost:3002** adresinde çalışır (`dev` script'i `-p 3002`
ile yapılandırılmıştır).

```bash
npm run lint   # ESLint kontrolü
npm run build  # Production build (tüm rotalar prerender edilir)
npm run start  # Production build'i çalıştırır
```

## Sayfalar

| Rota | Açıklama |
| --- | --- |
| `/` | Ana sayfa: hero, marquee, tanıtım, öne çıkan üniteler, özellikler, istatistik sayaç, yorumlar, rezervasyon CTA |
| `/odalar` | Tüm bungalov üniteleri, kategoriye göre filtre (Tümü / King Suit / Premium / Standart) |
| `/odalar/[slug]` | Ünite detayı: galeri (lightbox), özellik rozetleri, teknik özellik tablosu, sticky WhatsApp rezervasyon kartı, diğer üniteler |
| `/hakkimizda` | Tesis hikayesi, konum vurgusu, değerler |
| `/rezervasyon` | Tarih / kişi / ünite seçimli rezervasyon formu, canlı toplam hesaplama, WhatsApp'a yönlendirme |
| `/blog` | Gezi rehberi yazı listesi |
| `/blog/[slug]` | Gezi rehberi yazı detayı |
| `/sss` | Sıkça sorulan sorular (akordeon) |
| `/iletisim` | Adres, telefon, e-posta, çalışma saatleri, doğrulamalı iletişim formu |
| `not-found.tsx` | Özel 404 sayfası |
| `loading.tsx` | Genel yüklenme durumu |

Tüm sayfalarda sağ altta sabit yuvarlak WhatsApp butonu bulunur.

## Veri Kaynakları

`src/data/` klasöründe tip güvenli sabit veriler bulunur: `rooms.ts`,
`features.ts`, `testimonials.ts`, `faq.ts`, `blog.ts`. Gerçek bir backend
veya CMS bağlantısı yoktur; tüm içerik statik veridir.

## İletişim Bilgileri (yer tutucu)

- WhatsApp: +90 505 804 88 55
- E-posta: info@palmiyesuit.com
- Adres: Dereköy Mah. 26. Sk. No:15, 19 Mayıs / Samsun
