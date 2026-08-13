import { Car, Clapperboard, Coffee, Flame, TreePine, Waves, type LucideIcon } from "lucide-react";
import type { Feature } from "@/data/features";

const iconMap: Record<Feature["icon"], LucideIcon> = {
  waves: Waves,
  trees: TreePine,
  flame: Flame,
  clapperboard: Clapperboard,
  coffee: Coffee,
  car: Car,
};

export default function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = iconMap[feature.icon];

  return (
    <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5 transition hover:shadow-md">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal/10 text-teal">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-heading text-lg font-bold text-teal-dark">{feature.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-teal-dark/70">{feature.description}</p>
    </div>
  );
}
