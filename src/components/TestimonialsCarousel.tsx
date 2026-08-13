"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const testimonial = testimonials[index];

  const goPrev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const goNext = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-3xl bg-white p-8 text-center shadow-md ring-1 ring-black/5 sm:p-12">
        <Quote className="mx-auto h-9 w-9 text-sand" aria-hidden="true" />

        <p className="mt-5 text-lg leading-relaxed text-teal-dark sm:text-xl">
          &ldquo;{testimonial.text}&rdquo;
        </p>

        <div className="mt-6 flex items-center justify-center gap-1" aria-hidden="true">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-sand text-sand" />
          ))}
        </div>

        <div className="mt-5 flex items-center justify-center gap-3">
          <div className="relative h-12 w-12 overflow-hidden rounded-full">
            <Image
              src={testimonial.avatar}
              alt={`${testimonial.name} profil fotoğrafı`}
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div className="text-left">
            <p className="font-heading text-sm font-bold text-teal-dark">{testimonial.name}</p>
            <p className="text-xs text-teal-dark/60">{testimonial.city}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Önceki yorum"
          className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-teal text-teal transition hover:bg-teal hover:text-white"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="flex gap-2" role="tablist" aria-label="Yorum seçimi">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`${t.name} yorumunu göster`}
              onClick={() => setIndex(i)}
              className={`h-2.5 w-2.5 rounded-full transition ${
                i === index ? "bg-teal" : "bg-teal/25"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={goNext}
          aria-label="Sonraki yorum"
          className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-teal text-teal transition hover:bg-teal hover:text-white"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
