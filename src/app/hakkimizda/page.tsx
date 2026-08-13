import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartHandshake, Leaf, MapPin, Sparkles } from "lucide-react";
import { unsplashUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Palmiye Suit Bungalov'un hikayesi, Samsun'daki konumu ve misafirlerine sunduğu değerler.",
};

const values = [
  {
    icon: HeartHandshake,
    title: "Misafirperverlik",
    text: "Her misafirimizi kendi evimizde ağırlıyormuş gibi karşılıyor, konaklamanız boyunca yanınızda oluyoruz.",
  },
  {
    icon: Leaf,
    title: "Doğaya Saygı",
    text: "Tesisimizi kurarken doğal dokuyu koruduk, yapılaşmayı çevreyle uyumlu şekilde sınırlı tuttuk.",
  },
  {
    icon: Sparkles,
    title: "Özenli Detaylar",
    text: "Havuzdan kahvaltı sofrasına, her ünitede küçük ama fark yaratan detaylara özen gösteriyoruz.",
  },
];

export default function HakkimizdaPage() {
  return (
    <div className="bg-cream pb-24 pt-32 sm:pt-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-teal">
            Hakkımızda
          </span>
          <h1 className="mt-3 font-heading text-4xl font-extrabold text-teal-dark sm:text-5xl">
            Palmiye Suit Bungalov Hikayesi
          </h1>
        </div>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-lg">
            <Image
              src={unsplashUrl("photo-1613977257363-707ba9348227", { w: 1000 })}
              alt="Palmiye Suit Bungalov tesisinden bir görünüm"
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-heading text-2xl font-bold text-teal-dark sm:text-3xl">
              Bir Fikirden Butik Bir Tesise
            </h2>
            <p className="mt-5 leading-relaxed text-teal-dark/75">
              Palmiye Suit Bungalov, Samsun&apos;un yeşil doğasında kalabalık
              otel konseptine alternatif, mahremiyeti ön planda tutan bir
              tatil deneyimi kurma fikriyle hayata geçti. Yıllar içinde altı
              farklı üniteye ulaşan tesisimiz, her aşamada misafir
              geri bildirimleriyle şekillendi.
            </p>
            <p className="mt-4 leading-relaxed text-teal-dark/75">
              Bugün King Suit, Premium ve Standart kategorilerindeki
              ünitelerimizle çiftlerden ailelere, yalnız seyahat edenlerden
              arkadaş gruplarına kadar geniş bir misafir kitlesine ev sahipliği
              yapıyoruz. Amacımız her zaman aynı: doğayla iç içe, özel ve
              unutulmaz bir konaklama sunmak.
            </p>

            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-sm font-bold text-teal-dark">
                  Samsun, 19 Mayıs
                </p>
                <p className="text-xs text-teal-dark/60">
                  Şehir merkezine 40 dakika, doğaya sıfır mesafe.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-teal">
              Değerlerimiz
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-teal-dark sm:text-4xl">
              Bizi Biz Yapan Değerler
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-3xl bg-white p-7 text-center shadow-sm ring-1 ring-black/5"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal/10 text-teal">
                  <value.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold text-teal-dark">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-teal-dark/70">{value.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 rounded-[2.5rem] bg-teal-dark px-8 py-14 text-center dotted-pattern sm:px-16">
          <h2 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
            Bizi Yakından Tanıyın
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Bungalovlarımızı incelemek ya da tesisimizi ziyaret etmek için
            hemen keşfetmeye başlayın.
          </p>
          <Link
            href="/odalar"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-teal-dark shadow-lg transition hover:bg-cream"
          >
            Bungalovları Keşfet
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
