"use client";

import { useMemo, useState } from "react";
import RoomCard from "@/components/RoomCard";
import type { Room, RoomCategory } from "@/data/rooms";

const categories: Array<RoomCategory | "Tümü"> = [
  "Tümü",
  "King Suit",
  "Premium",
  "Standart",
];

export default function OdalarFilter({ rooms }: { rooms: Room[] }) {
  const [active, setActive] = useState<RoomCategory | "Tümü">("Tümü");

  const filtered = useMemo(
    () => (active === "Tümü" ? rooms : rooms.filter((room) => room.category === active)),
    [active, rooms]
  );

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Kategoriye göre filtrele">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            className={`rounded-full px-6 py-2.5 text-sm font-bold transition ${
              active === category
                ? "bg-teal text-white shadow-md"
                : "bg-white text-teal-dark ring-1 ring-teal/20 hover:bg-teal/10"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((room) => (
          <RoomCard key={room.slug} room={room} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-teal-dark/60">
          Bu kategoride şu anda ünite bulunmuyor.
        </p>
      )}
    </div>
  );
}
