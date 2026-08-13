import Link from "next/link";
import { ArrowLeft, Palmtree } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-teal px-5 py-32 text-center">
      <div className="dotted-pattern absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/15 opacity-30"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full border border-white/15 opacity-30"
        aria-hidden="true"
      />

      <div className="relative">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/15">
          <Palmtree className="h-10 w-10 text-sand" aria-hidden="true" />
        </span>
        <h1 className="mt-8 font-heading text-6xl font-extrabold text-white sm:text-7xl">404</h1>
        <p className="mt-4 font-heading text-2xl font-bold text-white">
          Aradığınız Sayfa Bulunamadı
        </p>
        <p className="mx-auto mt-3 max-w-md text-white/80">
          Bu sayfa taşınmış veya hiç var olmamış olabilir. Ana sayfaya dönerek
          bungalovlarımızı keşfetmeye devam edebilirsiniz.
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-teal-dark shadow-lg transition hover:bg-cream"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Ana Sayfaya Dön
        </Link>
      </div>
    </section>
  );
}
