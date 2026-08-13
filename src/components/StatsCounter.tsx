"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

const stats: Stat[] = [
  { label: "Premium Bungalov", value: 8, suffix: "+" },
  { label: "Misafir Puanı", value: 5, suffix: ".0" },
  { label: "Yıllık Deneyim", value: 6, suffix: "+" },
  { label: "Mutlu Misafir", value: 2400, suffix: "+" },
];

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const animate = () => {
      if (started.current) return;
      started.current = true;

      if (prefersReducedMotion) {
        setDisplay(value);
        return;
      }

      const duration = 1400;
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(eased * value));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) animate();
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="font-heading text-4xl font-extrabold text-white sm:text-5xl">
      {display}
      {suffix}
    </span>
  );
}

export default function StatsCounter() {
  return (
    <section className="bg-teal-dark dotted-pattern py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 text-center sm:px-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <Counter value={stat.value} suffix={stat.suffix} />
            <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-white/70">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
