import type { Metadata } from "next";
import FaqAccordion from "@/components/FaqAccordion";
import { faqItems } from "@/data/faq";

export const metadata: Metadata = {
  title: "Sıkça Sorulan Sorular",
  description:
    "Giriş-çıkış saatleri, evcil hayvan politikası, kahvaltı ve ödeme koşulları hakkında sıkça sorulan sorular.",
};

export default function SssPage() {
  return (
    <section className="bg-cream pb-24 pt-32 sm:pt-40">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-teal">SSS</span>
          <h1 className="mt-3 font-heading text-4xl font-extrabold text-teal-dark sm:text-5xl">
            Sıkça Sorulan Sorular
          </h1>
          <p className="mt-4 text-teal-dark/70">
            Aklınıza takılan bir soru varsa aşağıdaki listede cevabını bulabilir
            ya da bizimle doğrudan WhatsApp&apos;tan iletişime geçebilirsiniz.
          </p>
        </div>

        <div className="mt-12">
          <FaqAccordion items={faqItems} />
        </div>
      </div>
    </section>
  );
}
