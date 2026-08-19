import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { process } from "@/data/site";

export default function Process() {
  return (
    <section id="process" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Process"
          title="How we work together"
          aside="Three steps, no surprises. You always know what is running and what it cost."
        />

        <ol className="relative mt-12 md:grid md:grid-cols-3 md:gap-6">
          {/* Connecting rule across the steps on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-0 left-0 hidden h-px bg-gradient-to-r from-brand/45 via-brand/20 to-transparent md:block"
          />

          {process.map((item, i) => (
            <li key={item.step} className="relative">
              <Reveal delay={i * 0.1}>
                <div className="flex gap-5 pb-10 md:block md:pb-0">
                  {/* Numbered node */}
                  <div className="relative flex flex-col items-center md:block">
                    <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand/40 bg-ink text-sm font-extrabold text-brand shadow-[0_0_0_6px_rgba(215,223,88,0.06),0_0_28px_-4px_rgba(215,223,88,0.35)]">
                      {item.step}
                    </span>
                    {/* Vertical rule between nodes on mobile */}
                    {i < process.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="mt-2 w-px flex-1 bg-line md:hidden"
                      />
                    )}
                  </div>

                  <div className="md:mt-6 md:pr-8">
                    <h3 className="text-lg font-bold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
