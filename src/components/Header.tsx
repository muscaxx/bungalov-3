"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Palmtree } from "lucide-react";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/odalar", label: "Bungalovlar" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/blog", label: "Gezi Rehberi" },
  { href: "/sss", label: "SSS" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const menuRef = useRef<HTMLDivElement>(null);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const transparent = isHome && !scrolled && !menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        transparent ? "bg-transparent" : "bg-teal/95 backdrop-blur shadow-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-lg font-extrabold text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
            <Palmtree className="h-5 w-5 text-sand" aria-hidden="true" />
          </span>
          Palmiye Suit
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold text-white/90 transition hover:text-white ${
                pathname === link.href ? "text-white underline underline-offset-4" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/rezervasyon"
            className="rounded-full bg-white px-6 py-2.5 text-sm font-bold text-teal-dark shadow-sm transition hover:bg-cream"
          >
            Hemen Rezervasyon Yap
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white lg:hidden"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="fixed inset-0 top-0 z-40 flex h-dvh w-full flex-col bg-teal-dark px-6 py-24 dotted-pattern lg:hidden"
        >
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Menüyü kapat"
            className="absolute right-5 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white"
          >
            <X className="h-6 w-6" />
          </button>
          <nav className="flex flex-1 flex-col items-center justify-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-heading text-2xl font-bold text-white"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/rezervasyon"
              className="mt-4 rounded-full bg-white px-8 py-3 text-base font-bold text-teal-dark"
            >
              Hemen Rezervasyon Yap
            </Link>
            <a
              href={whatsappLink("Merhaba, Palmiye Suit Bungalov hakkında bilgi almak istiyorum.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-white/80"
            >
              WhatsApp: {WHATSAPP_DISPLAY}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
