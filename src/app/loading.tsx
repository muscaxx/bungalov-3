import { Palmtree } from "lucide-react";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Yükleniyor"
      className="flex min-h-[70vh] flex-col items-center justify-center gap-4 bg-cream"
    >
      <span className="flex h-16 w-16 animate-pulse items-center justify-center rounded-full bg-teal/10 text-teal">
        <Palmtree className="h-8 w-8" aria-hidden="true" />
      </span>
      <p className="text-sm font-semibold uppercase tracking-widest text-teal-dark/60">
        Yükleniyor
      </p>
    </div>
  );
}
