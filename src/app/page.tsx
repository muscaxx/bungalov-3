import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Waves,
} from "lucide-react";
import WaveDivider from "@/components/WaveDivider";
import Marquee from "@/components/Marquee";
import RoomCard from "@/components/RoomCard";
import FeatureCard from "@/components/FeatureCard";
import StatsCounter from "@/components/StatsCounter";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import { rooms } from "@/data/rooms";
import { features } from "@/data/features";
import { unsplashUrl, whatsappLink } from "@/lib/utils";

const introPoints = [
  {
    icon: Waves,
    text: "Her ünitede ısıtmalı özel havuz ve jakuzi",
  },
  {
    icon: ShieldCheck,
    text: "Mahremiyet odaklı, doğayla çevrili teraslar",
  },
  {
    icon: Sparkles,
    text: "Şömine, barbekü ve açık hava sineması imkânı",
  },
  {
    icon: CheckCircle2,
    text: "WhatsApp üzerinden hızlı ve kolay rezervasyon",
  },
];

export default function Home() {
  const featuredRooms = rooms.slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-teal pb-28 pt-32 sm:pt-40">
        <div className="dotted-pattern absolute inset-0 opacity-40" aria-hidden="true" />
        <div
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/15 opacity-30 sm:h-96 sm:w-96"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full border border-white/15 opacity-30 sm:h-[26rem] sm:w-[26rem]"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8">
          <div>
            <span className="inline-flex items-center rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
              Samsun Bungalov Tatili
            </span>

            <h1 className="mt-6 font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Kendi Özel Havuzunuzda,
              <br className="hidden sm:block" /> Tropikal Bir Kaçamak
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
              Palmiye Suit Bungalov, Samsun&apos;un yeşil doğasında her ünitesinde
              özel havuz ve jakuzi bulunan butik bir tatil deneyimi sunar.
              Şehrin telaşından uzaklaşın, doğayla iç içe huzuru keşfedin.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={whatsappLink(
                  "Merhaba, Palmiye Suit Bungalov hakkında bilgi almak ve rezervasyon yaptırmak istiyorum."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-teal-dark shadow-lg transition hover:bg-cream"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp&apos;tan Rezervasyon
              </a>
              <Link
                href="/odalar"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Bungalovları Keşfet
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.5rem] shadow-2xl ring-4 ring-white/10">
              <Image
                src={unsplashUrl("photo-1610641818989-c2051b5e2cfd", { w: 1000, h: 1250 })}
                alt="Palmiye ağaçlarıyla çevrili özel havuz, Palmiye Suit Bungalov"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -left-6 top-8 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-left-10">
              <div className="flex" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-sand text-sand" />
                ))}
              </div>
              <div>
                <p className="font-heading text-sm font-extrabold text-teal-dark">5.0 Puan</p>
                <p className="text-[11px] text-teal-dark/60">Misafir Değerlendirmesi</p>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-4 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-right-10">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal/10 text-teal">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-sm font-extrabold text-teal-dark">Konum</p>
                <p className="text-[11px] text-teal-dark/60">Samsun, 19 Mayıs</p>
              </div>
            </div>
          </div>
        </div>

        <WaveDivider fill="#E8C39E" className="absolute inset-x-0 bottom-0" />
      </section>

      <Marquee />

      {/* NEDEN PALMİYE SUIT */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-lg">
              <Image
                src={unsplashUrl("photo-1602343168117-bb8ffe3e2e9f", { w: 1000 })}
                alt="Palmiye Suit Bungalov villa ve özel havuz dış cephesi"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden aspect-square w-40 overflow-hidden rounded-2xl border-4 border-cream shadow-lg sm:block">
              <Image
                src={unsplashUrl("photo-1621293954908-907159247fc8", { w: 400 })}
                alt="Ahşap detaylı spa köşesi"
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-teal">
              Neden Palmiye Suit?
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-teal-dark sm:text-4xl">
              Doğayla İç İçe, Size Özel Bir Dünya
            </h2>
            <p className="mt-5 leading-relaxed text-teal-dark/75">
              Palmiye Suit Bungalov, kalabalık otel konseptinin aksine size ve
              sevdiklerinize özel bir tatil deneyimi vaat eder. Her ünitede
              ısıtmalı özel havuz, jakuzi ve doğaya açılan geniş teraslar sizi
              bekliyor. Amacımız, Samsun&apos;un yeşil dokusunda unutamayacağınız
              anlar yaşatmak.
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {introPoints.map((point) => (
                <li key={point.text} className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                    <point.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium leading-snug text-teal-dark/80">
                    {point.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ÖNE ÇIKAN ÜNİTELER */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal">
                Bungalovlarımız
              </span>
              <h2 className="mt-3 font-heading text-3xl font-extrabold text-teal-dark sm:text-4xl">
                Öne Çıkan Ünitelerimiz
              </h2>
            </div>
            <Link
              href="/odalar"
              className="inline-flex items-center gap-2 rounded-full border-2 border-teal px-6 py-3 text-xs font-bold uppercase tracking-wider text-teal transition hover:bg-teal hover:text-white"
            >
              Tümünü Gör
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {featuredRooms.map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </div>
        </div>
      </section>

      {/* TESİS ÖZELLİKLERİ */}
      <section className="relative bg-teal pb-24 pt-20">
        <WaveDivider fill="#ffffff" flip className="absolute inset-x-0 top-0" />
        <div className="dotted-pattern absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 pt-8 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-sand">
              Tesis Olanakları
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-white sm:text-4xl">
              Tatiliniz İçin İhtiyacınız Olan Her Şey
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      <StatsCounter />

      {/* YORUMLAR */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-teal">
              Misafir Yorumları
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-teal-dark sm:text-4xl">
              Misafirlerimiz Ne Diyor?
            </h2>
          </div>

          <div className="mt-12">
            <TestimonialsCarousel />
          </div>
        </div>
      </section>

      {/* REZERVASYON CTA */}
      <section className="bg-white pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="dotted-pattern relative overflow-hidden rounded-[2.5rem] bg-teal-dark px-8 py-14 text-center shadow-xl sm:px-16 sm:py-20">
            <h2 className="relative font-heading text-3xl font-extrabold text-white sm:text-4xl">
              Tropikal Kaçamağınız İçin Yerinizi Ayırtın
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-white/80">
              Özel havuzunuz, jakuzinizi ve doğanın huzurunu sizin için ayırıyoruz.
              Hemen rezervasyon oluşturun ya da WhatsApp&apos;tan bize yazın.
            </p>
            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/rezervasyon"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-teal-dark shadow-lg transition hover:bg-cream"
              >
                Rezervasyon Formu
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink(
                  "Merhaba, Palmiye Suit Bungalov hakkında bilgi almak ve rezervasyon yaptırmak istiyorum."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
