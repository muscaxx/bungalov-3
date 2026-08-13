"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { unsplashUrl } from "@/lib/utils";

export default function Gallery({ images, roomName }: { images: string[]; roomName: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const showPrev = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length)),
    [images.length]
  );
  const showNext = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i + 1) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (openIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, showPrev, showNext]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:grid-rows-2 sm:h-[520px]">
        <button
          type="button"
          onClick={() => setOpenIndex(0)}
          className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl sm:col-span-2 sm:row-span-2 sm:aspect-auto sm:h-full"
          aria-label={`${roomName} - fotoğraf 1'i büyüt`}
        >
          <Image
            src={unsplashUrl(images[0], { w: 1200 })}
            alt={`${roomName} fotoğrafı 1`}
            fill
            sizes="(max-width: 640px) 100vw, 40vw"
            className="object-cover transition hover:scale-105"
            priority
          />
        </button>

        {images.slice(1, 5).map((img, i) => (
          <button
            key={img + i}
            type="button"
            onClick={() => setOpenIndex(i + 1)}
            className="relative aspect-square overflow-hidden rounded-3xl sm:aspect-auto sm:h-full"
            aria-label={`${roomName} - fotoğraf ${i + 2}'yi büyüt`}
          >
            <Image
              src={unsplashUrl(img, { w: 700 })}
              alt={`${roomName} fotoğrafı ${i + 2}`}
              fill
              sizes="(max-width: 640px) 50vw, 20vw"
              className="object-cover transition hover:scale-105"
            />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${roomName} fotoğraf galerisi`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={close}
            aria-label="Galeriyi kapat"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={showPrev}
            aria-label="Önceki fotoğraf"
            className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          <div className="relative aspect-[4/3] w-full max-w-3xl">
            <Image
              src={unsplashUrl(images[openIndex], { w: 1400 })}
              alt={`${roomName} fotoğrafı ${openIndex + 1}`}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label="Sonraki fotoğraf"
            className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>

          <p className="absolute bottom-6 text-sm font-semibold text-white/70">
            {openIndex + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}
