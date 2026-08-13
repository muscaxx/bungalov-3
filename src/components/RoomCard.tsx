import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Maximize, Users } from "lucide-react";
import type { Room } from "@/data/rooms";
import { formatPrice, unsplashUrl } from "@/lib/utils";

export default function RoomCard({ room }: { room: Room }) {
  return (
    <Link
      href={`/odalar/${room.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={unsplashUrl(room.images[0], { w: 900 })}
          alt={`${room.name} - ${room.category} bungalov`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-dark">
          {room.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl font-bold text-teal-dark">{room.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-teal-dark/70">{room.tagline}</p>

        <div className="mt-4 flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-teal-dark/60">
          <span className="flex items-center gap-1.5">
            <Users className="h-4 w-4" aria-hidden="true" /> {room.capacity} Kişi
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize className="h-4 w-4" aria-hidden="true" /> {room.size} m²
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {room.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="rounded-full bg-cream px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-teal-dark"
            >
              {amenity}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-6">
          <div>
            <span className="block text-lg font-extrabold text-teal">
              {formatPrice(room.pricePerNight)}
            </span>
            <span className="text-xs text-teal-dark/60">/ gecelik</span>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal text-white transition group-hover:bg-teal-dark">
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
