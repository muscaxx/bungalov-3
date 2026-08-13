import type { Metadata } from "next";
import { Poppins, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from "@/lib/utils";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
});

const siteUrl = "https://www.palmiyesuit.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Palmiye Suit Bungalov | Samsun Özel Havuzlu Bungalov Tatili",
    template: "%s | Palmiye Suit Bungalov",
  },
  description:
    "Samsun'da her ünitesinde özel havuz ve jakuzi bulunan tropikal butik bungalov tesisi. Doğayla iç içe, sıcak ve konforlu bir tatil için hemen rezervasyon yapın.",
  keywords: [
    "Samsun bungalov",
    "özel havuzlu bungalov",
    "jakuzili bungalov",
    "Samsun tatil",
    "butik bungalov",
    "Palmiye Suit",
  ],
  openGraph: {
    title: "Palmiye Suit Bungalov | Samsun Özel Havuzlu Bungalov Tatili",
    description:
      "Samsun'da her ünitesinde özel havuz ve jakuzi bulunan tropikal butik bungalov tesisi.",
    url: siteUrl,
    siteName: "Palmiye Suit Bungalov",
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Palmiye Suit Bungalov | Samsun Özel Havuzlu Bungalov Tatili",
    description:
      "Samsun'da her ünitesinde özel havuz ve jakuzi bulunan tropikal butik bungalov tesisi.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Palmiye Suit Bungalov",
  description:
    "Samsun'da her ünitesinde özel havuz ve jakuzi bulunan tropikal butik bungalov tesisi.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Dereköy Mah. 26. Sk. No:15",
    addressLocality: "19 Mayıs / Samsun",
    addressCountry: "TR",
  },
  telephone: `+${WHATSAPP_DISPLAY.replace(/\s|\+/g, "")}`,
  email: CONTACT_EMAIL,
  priceRange: "₺₺₺",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Özel Havuz" },
    { "@type": "LocationFeatureSpecification", name: "Jakuzi" },
    { "@type": "LocationFeatureSpecification", name: "Kahvaltı" },
    { "@type": "LocationFeatureSpecification", name: "Barbekü Alanı" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${poppins.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream text-teal-dark">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
