import Reveal from "./Reveal";

// Matches the reference layout: big title left, supporting line right.
export default function SectionHeading({ eyebrow, title, aside, className = "" }) {
  return (
    <div
      className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-16 ${className}`}
    >
      <Reveal className="max-w-2xl">
        {eyebrow && (
          <p className="mb-3 flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] text-brand uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h2 className="text-gradient text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-balance">
          {title}
        </h2>
      </Reveal>
      {aside && (
        <Reveal delay={0.1} className="max-w-sm">
          <p className="text-[15px] leading-relaxed text-muted">{aside}</p>
        </Reveal>
      )}
    </div>
  );
}
