import { ticker } from "@/data/site";

export default function Ticker() {
  // Duplicated once so the -50% translate loops seamlessly.
  const items = [...ticker, ...ticker];

  return (
    <section
      className="border-y border-line py-6 overflow-hidden"
      aria-label="Services offered"
    >
      <div className="flex w-max animate-[var(--animate-ticker)] items-center">
        {items.map((item, i) => (
          <span key={i} className="flex items-center" aria-hidden={i >= ticker.length}>
            <span className="px-8 text-[15px] font-semibold text-white/60 sm:px-12 sm:text-base">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          </span>
        ))}
      </div>
    </section>
  );
}
