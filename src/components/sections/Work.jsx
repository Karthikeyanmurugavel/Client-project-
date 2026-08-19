import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { work } from "@/data/site";

export default function Work() {
  return (
    <section id="work" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Work"
          title="What I do exceptionally."
          aside="These are self-directed projects built to a real brief, each labelled as a sample — no borrowed client logos here."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {work.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <article className="group card-hover hover:card-hover-on h-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-ink-card">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                  />
                  {/* Scrim keeps the badge and number readable over any photo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />
                  <div
                    className="absolute inset-0 opacity-25 mix-blend-soft-light"
                    style={{ backgroundColor: item.accent }}
                    aria-hidden="true"
                  />

                  {item.sample && (
                    <span className="absolute top-4 right-4 rounded-full border border-brand/30 bg-ink/80 px-3 py-1 text-[10px] font-extrabold tracking-[0.12em] text-brand uppercase backdrop-blur">
                      Sample Project
                    </span>
                  )}

                  <span
                    className="absolute bottom-4 left-5 text-5xl font-extrabold tracking-tight opacity-70"
                    style={{ color: item.accent }}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}.
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-[11px] font-bold tracking-[0.14em] text-brand uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-2.5 flex items-center gap-1.5 text-lg font-bold tracking-tight">
                    {item.title}
                    <ArrowUpRight
                      size={17}
                      className="text-white/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                      aria-hidden="true"
                    />
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">
                    {item.blurb}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
