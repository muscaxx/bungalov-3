import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { CONTACT_ADDRESS, CONTACT_EMAIL, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Palmiye Suit Bungalov ile iletişime geçin: adres, telefon, e-posta ve çalışma saatleri bilgileri.",
};

const infoCards = [
  {
    icon: MapPin,
    title: "Adres",
    lines: [CONTACT_ADDRESS],
  },
  {
    icon: Phone,
    title: "Telefon / WhatsApp",
    lines: [WHATSAPP_DISPLAY],
  },
  {
    icon: Mail,
    title: "E-posta",
    lines: [CONTACT_EMAIL],
  },
  {
    icon: Clock,
    title: "Çalışma Saatleri",
    lines: ["Her gün 08:00 - 22:00", "Rezervasyon danışma hattı 7/24 WhatsApp"],
  },
];

export default function IletisimPage() {
  return (
    <section className="bg-cream pb-24 pt-32 sm:pt-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-teal">İletişim</span>
          <h1 className="mt-3 font-heading text-4xl font-extrabold text-teal-dark sm:text-5xl">
            Bize Ulaşın
          </h1>
          <p className="mt-4 text-teal-dark/70">
            Sorularınız için formu doldurabilir ya da doğrudan WhatsApp
            üzerinden bize yazabilirsiniz.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {infoCards.map((card) => (
            <div key={card.title} className="rounded-3xl bg-white p-6 text-center shadow-sm ring-1 ring-black/5">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal/10 text-teal">
                <card.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-heading text-sm font-bold text-teal-dark">{card.title}</h2>
              {card.lines.map((line) => (
                <p key={line} className="mt-1 text-xs leading-relaxed text-teal-dark/65">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          <div className="lg:col-span-2">
            <div className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-3xl bg-teal-dark p-8 text-white dotted-pattern">
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                  <MapPin className="h-6 w-6 text-sand" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-heading text-xl font-bold">Konumumuz</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {CONTACT_ADDRESS}. Samsun şehir merkezine yaklaşık 40 dakika
                  mesafede, doğayla iç içe bir konumdayız.
                </p>
              </div>
              <a
                href={whatsappLink("Merhaba, Palmiye Suit Bungalov konumu hakkında bilgi almak istiyorum.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-teal-dark transition hover:bg-cream"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Konumu WhatsApp&apos;tan Sor
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
