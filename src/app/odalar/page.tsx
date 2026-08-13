import type { Metadata } from "next";
import OdalarFilter from "@/components/OdalarFilter";
import { rooms } from "@/data/rooms";

export const metadata: Metadata = {
  title: "Bungalovlar",
  description:
    "Palmiye Suit Bungalov'un özel havuzlu ve jakuzili King Suit, Premium ve Standart ünitelerini keşfedin.",
};

export default function OdalarPage() {
  return (
    <section className="bg-cream pb-24 pt-32 sm:pt-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-teal">
            Bungalovlarımız
          </span>
          <h1 className="mt-3 font-heading text-4xl font-extrabold text-teal-dark sm:text-5xl">
            Size Uygun Üniteyi Keşfedin
          </h1>
          <p className="mt-4 text-teal-dark/70">
            6 farklı ünite tipimiz arasından ihtiyacınıza en uygun bungalovu
            seçin. Her biri özel donanımı ve karakteriyle sizi bekliyor.
          </p>
        </div>

        <div className="mt-12">
          <OdalarFilter rooms={rooms} />
        </div>
      </div>
    </section>
  );
}
