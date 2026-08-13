"use client";

import { useMemo, useState } from "react";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { formatPrice, whatsappLink } from "@/lib/utils";
import type { Room } from "@/data/rooms";

export default function BookingCard({ room }: { room: Room }) {
  const [nights, setNights] = useState(2);

  const total = useMemo(() => nights * room.pricePerNight, [nights, room.pricePerNight]);

  const message = `Merhaba, ${room.name} ünitesi için ${nights} gecelik rezervasyon yapmak istiyorum. Tahmini toplam: ${formatPrice(
    total
  )}. Müsaitlik durumunu öğrenebilir miyim?`;

  return (
    <div className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5 sm:p-8">
      <p className="text-xs font-bold uppercase tracking-wider text-teal">{room.category}</p>
      <div className="mt-1 flex items-baseline gap-1">
        <span className="font-heading text-3xl font-extrabold text-teal-dark">
          {formatPrice(room.pricePerNight)}
        </span>
        <span className="text-sm text-teal-dark/60">/ gecelik</span>
      </div>

      <div className="mt-6">
        <label htmlFor="nights" className="text-xs font-bold uppercase tracking-wider text-teal-dark/60">
          Gece Sayısı
        </label>
        <div className="mt-2 flex items-center justify-between rounded-full bg-cream px-4 py-2">
          <button
            type="button"
            onClick={() => setNights((n) => Math.max(1, n - 1))}
            aria-label="Gece sayısını azalt"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-teal-dark shadow-sm transition hover:bg-teal hover:text-white"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <span id="nights" className="font-heading text-lg font-bold text-teal-dark">
            {nights} Gece
          </span>
          <button
            type="button"
            onClick={() => setNights((n) => Math.min(30, n + 1))}
            aria-label="Gece sayısını artır"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-teal-dark shadow-sm transition hover:bg-teal hover:text-white"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-teal-dark/10 pt-5">
        <span className="text-sm font-semibold text-teal-dark/70">Toplam Tutar</span>
        <span className="font-heading text-2xl font-extrabold text-teal">{formatPrice(total)}</span>
      </div>

      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-teal px-6 py-4 text-sm font-bold text-white shadow-md transition hover:bg-teal-dark"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        WhatsApp&apos;tan Rezervasyon Yap
      </a>

      <p className="mt-4 text-center text-xs leading-relaxed text-teal-dark/50">
        Online ödeme alınmaz. Rezervasyonunuz WhatsApp üzerinden onaylanır,
        ödeme tesise girişte yapılır.
      </p>
    </div>
  );
}
