"use client";

import { useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";
import { rooms } from "@/data/rooms";
import { formatDate, formatPrice, whatsappLink } from "@/lib/utils";

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function addDaysIso(iso: string, days: number) {
  const date = new Date(iso);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

export default function ReservationForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [checkIn, setCheckIn] = useState(todayIso());
  const [checkOut, setCheckOut] = useState(addDaysIso(todayIso(), 2));
  const [guests, setGuests] = useState(2);
  const [roomSlug, setRoomSlug] = useState(rooms[0].slug);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const selectedRoom = rooms.find((r) => r.slug === roomSlug) ?? rooms[0];

  const nights = useMemo(() => {
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    const diff = Math.round((outDate.getTime() - inDate.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const total = nights * selectedRoom.pricePerNight;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !phone.trim()) {
      setError("Lütfen ad soyad ve telefon bilgilerinizi girin.");
      return;
    }
    if (nights <= 0) {
      setError("Çıkış tarihi, giriş tarihinden sonra olmalıdır.");
      return;
    }

    const message = [
      "Merhaba, Palmiye Suit Bungalov için rezervasyon talebim aşağıdaki gibidir:",
      "",
      `Ad Soyad: ${name}`,
      `Telefon: ${phone}`,
      `Ünite: ${selectedRoom.name}`,
      `Giriş: ${formatDate(checkIn)}`,
      `Çıkış: ${formatDate(checkOut)}`,
      `Gece Sayısı: ${nights}`,
      `Kişi Sayısı: ${guests}`,
      `Tahmini Toplam: ${formatPrice(total)}`,
      note ? `Not: ${note}` : "",
      "",
      "Müsaitlik durumunu ve rezervasyon detaylarını öğrenebilir miyim?",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-teal-dark/60">
            Ad Soyad
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="mt-2 w-full rounded-2xl border border-teal-dark/15 bg-cream px-4 py-3 text-sm text-teal-dark outline-none focus:border-teal focus:ring-2 focus:ring-teal/30"
            placeholder="Adınız Soyadınız"
          />
        </div>

        <div>
          <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-teal-dark/60">
            Telefon
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="mt-2 w-full rounded-2xl border border-teal-dark/15 bg-cream px-4 py-3 text-sm text-teal-dark outline-none focus:border-teal focus:ring-2 focus:ring-teal/30"
            placeholder="05XX XXX XX XX"
          />
        </div>

        <div>
          <label htmlFor="checkIn" className="text-xs font-bold uppercase tracking-wider text-teal-dark/60">
            Giriş Tarihi
          </label>
          <input
            id="checkIn"
            type="date"
            value={checkIn}
            min={todayIso()}
            onChange={(e) => setCheckIn(e.target.value)}
            required
            className="mt-2 w-full rounded-2xl border border-teal-dark/15 bg-cream px-4 py-3 text-sm text-teal-dark outline-none focus:border-teal focus:ring-2 focus:ring-teal/30"
          />
        </div>

        <div>
          <label htmlFor="checkOut" className="text-xs font-bold uppercase tracking-wider text-teal-dark/60">
            Çıkış Tarihi
          </label>
          <input
            id="checkOut"
            type="date"
            value={checkOut}
            min={checkIn}
            onChange={(e) => setCheckOut(e.target.value)}
            required
            className="mt-2 w-full rounded-2xl border border-teal-dark/15 bg-cream px-4 py-3 text-sm text-teal-dark outline-none focus:border-teal focus:ring-2 focus:ring-teal/30"
          />
        </div>

        <div>
          <label htmlFor="guests" className="text-xs font-bold uppercase tracking-wider text-teal-dark/60">
            Kişi Sayısı
          </label>
          <input
            id="guests"
            type="number"
            min={1}
            max={8}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            required
            className="mt-2 w-full rounded-2xl border border-teal-dark/15 bg-cream px-4 py-3 text-sm text-teal-dark outline-none focus:border-teal focus:ring-2 focus:ring-teal/30"
          />
        </div>

        <div>
          <label htmlFor="room" className="text-xs font-bold uppercase tracking-wider text-teal-dark/60">
            Ünite Seçimi
          </label>
          <select
            id="room"
            value={roomSlug}
            onChange={(e) => setRoomSlug(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-teal-dark/15 bg-cream px-4 py-3 text-sm text-teal-dark outline-none focus:border-teal focus:ring-2 focus:ring-teal/30"
          >
            {rooms.map((room) => (
              <option key={room.slug} value={room.slug}>
                {room.name} — {formatPrice(room.pricePerNight)} / gece
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="note" className="text-xs font-bold uppercase tracking-wider text-teal-dark/60">
            Notunuz (opsiyonel)
          </label>
          <textarea
            id="note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            className="mt-2 w-full rounded-2xl border border-teal-dark/15 bg-cream px-4 py-3 text-sm text-teal-dark outline-none focus:border-teal focus:ring-2 focus:ring-teal/30"
            placeholder="Özel bir isteğiniz varsa buraya yazabilirsiniz."
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-cream px-6 py-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-teal-dark/60">
            {selectedRoom.name} · {nights > 0 ? `${nights} gece` : "Tarih seçiniz"}
          </p>
          <p className="mt-1 font-heading text-2xl font-extrabold text-teal">
            {formatPrice(total)}
          </p>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-teal-dark"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp&apos;tan Gönder
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm font-semibold text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}
