import Link from "next/link";
import { Camera, Mail, MapPin, Palmtree, Phone, Users } from "lucide-react";
import { CONTACT_ADDRESS, CONTACT_EMAIL, WHATSAPP_DISPLAY } from "@/lib/utils";

const siteLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/odalar", label: "Bungalovlar" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/rezervasyon", label: "Rezervasyon" },
];

const infoLinks = [
  { href: "/blog", label: "Gezi Rehberi" },
  { href: "/sss", label: "Sıkça Sorulan Sorular" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Footer() {
  return (
    <footer className="bg-teal-dark text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 font-heading text-lg font-extrabold">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                <Palmtree className="h-5 w-5 text-sand" aria-hidden="true" />
              </span>
              Palmiye Suit
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Samsun&apos;da özel havuzlu ve jakuzili butik bungalov tatili.
              Doğayla iç içe, sıcak ve tropikal bir kaçamak sizi bekliyor.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="#"
                aria-label="Instagram hesabımız"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
              >
                <Camera className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href="#"
                aria-label="Facebook sayfamız"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
              >
                <Users className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-sand">
              Site Haritası
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-sand">
              Kurumsal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {infoLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-sand">
              İletişim
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sand" aria-hidden="true" />
                <span>{CONTACT_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sand" aria-hidden="true" />
                <a href={`tel:+${WHATSAPP_DISPLAY.replace(/\s|\+/g, "")}`} className="hover:text-white">
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-sand" aria-hidden="true" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/60">
          © {new Date().getFullYear()} Palmiye Suit Bungalov. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}
