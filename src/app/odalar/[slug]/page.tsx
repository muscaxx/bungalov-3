import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Maximize, Users } from "lucide-react";
import Gallery from "@/components/Gallery";
import BookingCard from "@/components/BookingCard";
import RoomCard from "@/components/RoomCard";
import { getRoomBySlug, rooms } from "@/data/rooms";
import { unsplashUrl } from "@/lib/utils";

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoomBySlug(slug);

  if (!room) {
    return { title: "Ünite Bulunamadı" };
  }

  return {
    title: room.name,
    description: room.tagline,
    openGraph: {
      title: `${room.name} | Palmiye Suit Bungalov`,
      description: room.tagline,
      images: [unsplashUrl(room.images[0], { w: 1200 })],
    },
  };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);

  if (!room) {
    notFound();
  }

  const otherRooms = rooms.filter((r) => r.slug !== room.slug).slice(0, 3);

  return (
    <div className="bg-cream pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="text-xs font-semibold text-teal-dark/60">
          <Link href="/" className="hover:text-teal">Ana Sayfa</Link>
          <span className="mx-2">/</span>
          <Link href="/odalar" className="hover:text-teal">Bungalovlar</Link>
          <span className="mx-2">/</span>
          <span className="text-teal-dark">{room.name}</span>
        </nav>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal">
              {room.category}
            </span>
            <h1 className="mt-2 font-heading text-3xl font-extrabold text-teal-dark sm:text-4xl">
              {room.name}
            </h1>
          </div>
          <div className="flex items-center gap-5 text-sm font-semibold text-teal-dark/70">
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4" aria-hidden="true" /> {room.capacity} Kişi
            </span>
            <span className="flex items-center gap-1.5">
              <Maximize className="h-4 w-4" aria-hidden="true" /> {room.size} m²
            </span>
          </div>
        </div>

        <div className="mt-8">
          <Gallery images={room.images} roomName={room.name} />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-2">
              {room.amenities.map((amenity) => (
                <span
                  key={amenity}
                  className="rounded-full bg-teal/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-teal-dark"
                >
                  {amenity}
                </span>
              ))}
            </div>

            <h2 className="mt-8 font-heading text-2xl font-bold text-teal-dark">
              Ünite Hakkında
            </h2>
            <p className="mt-4 leading-relaxed text-teal-dark/75">{room.description}</p>

            <h2 className="mt-10 font-heading text-2xl font-bold text-teal-dark">
              Bu Ünitede Neler Var?
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {room.amenities.map((amenity) => (
                <li key={amenity} className="flex items-center gap-2.5 text-sm font-medium text-teal-dark/80">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  {amenity.charAt(0) + amenity.slice(1).toLowerCase()}
                </li>
              ))}
            </ul>

            <h2 className="mt-10 font-heading text-2xl font-bold text-teal-dark">
              Teknik Özellikler
            </h2>
            <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-teal-dark/10">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-teal-dark/10 bg-white">
                    <th className="w-1/2 px-5 py-3.5 text-left font-semibold text-teal-dark/60">
                      Kategori
                    </th>
                    <td className="px-5 py-3.5 text-teal-dark">{room.category}</td>
                  </tr>
                  <tr className="border-b border-teal-dark/10 bg-cream/40">
                    <th className="px-5 py-3.5 text-left font-semibold text-teal-dark/60">
                      Maksimum Kapasite
                    </th>
                    <td className="px-5 py-3.5 text-teal-dark">{room.capacity} Kişi</td>
                  </tr>
                  <tr className="border-b border-teal-dark/10 bg-white">
                    <th className="px-5 py-3.5 text-left font-semibold text-teal-dark/60">
                      Alan
                    </th>
                    <td className="px-5 py-3.5 text-teal-dark">{room.size} m²</td>
                  </tr>
                  <tr className="bg-cream/40">
                    <th className="px-5 py-3.5 text-left font-semibold text-teal-dark/60">
                      Gecelik Fiyat
                    </th>
                    <td className="px-5 py-3.5 font-bold text-teal">
                      {new Intl.NumberFormat("tr-TR", {
                        style: "currency",
                        currency: "TRY",
                        maximumFractionDigits: 0,
                      }).format(room.pricePerNight)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-28">
              <BookingCard room={room} />
            </div>
          </div>
        </div>

        {otherRooms.length > 0 && (
          <div className="mt-20">
            <h2 className="font-heading text-2xl font-bold text-teal-dark">Diğer Üniteler</h2>
            <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {otherRooms.map((r) => (
                <RoomCard key={r.slug} room={r} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
