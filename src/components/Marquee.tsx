export default function Marquee() {
  const items = Array.from({ length: 8 });

  return (
    <div className="relative overflow-hidden bg-sand py-4">
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {[...items, ...items].map((_, i) => (
          <span
            key={i}
            className="font-heading text-xl font-extrabold tracking-wide text-teal-dark sm:text-2xl"
          >
            PALMİYE SUIT <span className="text-teal">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
