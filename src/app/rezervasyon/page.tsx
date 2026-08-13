import type { Metadata } from "next";
import ReservationForm from "@/components/ReservationForm";

export const metadata: Metadata = {
  title: "Rezervasyon",
  description:
    "Palmiye Suit Bungalov'da tarih, kişi sayısı ve ünite seçerek WhatsApp üzerinden hızlıca rezervasyon talebi oluşturun.",
};

export default function RezervasyonPage() {
  return (
    <section className="bg-cream pb-24 pt-32 sm:pt-40">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-teal">
            Rezervasyon
          </span>
          <h1 className="mt-3 font-heading text-4xl font-extrabold text-teal-dark sm:text-5xl">
            Yerinizi Şimdi Ayırtın
          </h1>
          <p className="mt-4 text-teal-dark/70">
            Formu doldurun, bilgileriniz otomatik olarak WhatsApp mesajına
            dönüşsün. Online ödeme alınmaz, rezervasyonunuz ekibimiz
            tarafından WhatsApp üzerinden onaylanır.
          </p>
        </div>

        <div className="mt-12">
          <ReservationForm />
        </div>
      </div>
    </section>
  );
}
