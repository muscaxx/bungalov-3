export function formatPrice(value: number): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function unsplashUrl(
  id: string,
  opts: { w?: number; h?: number; q?: number } = {}
): string {
  const { w = 1600, q = 80 } = opts;
  const params = new URLSearchParams({
    auto: "format",
    fit: "crop",
    w: String(w),
    q: String(q),
  });
  if (opts.h) params.set("h", String(opts.h));
  return `https://images.unsplash.com/${id}?${params.toString()}`;
}

export const WHATSAPP_NUMBER = "905058048855";
export const WHATSAPP_DISPLAY = "+90 505 804 88 55";
export const CONTACT_EMAIL = "info@palmiyesuit.com";
export const CONTACT_ADDRESS =
  "Dereköy Mah. 26. Sk. No:15, 19 Mayıs / Samsun";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
