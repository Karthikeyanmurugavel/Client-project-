import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { services, alsoAvailable } from "@/data/site";

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Services That Drive Results"
          aside="Four things I do well, rather than a long list I half-cover. Everything is scoped in writing before we start."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.07}>
              <article className="group card-hover hover:card-hover-on relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-ink-card p-6">
                {/* Per-card colour bloom, matching the reference cards */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-10 h-36 w-36 rounded-full opacity-25 blur-[55px] transition-opacity duration-300 group-hover:opacity-50"
                  style={{ backgroundColor: service.glow }}
                />

                <div className="relative flex h-full flex-col">
                  {/* Index marker keeps the four cards feeling like a set */}
                  <span
                    className="mb-4 text-[11px] font-extrabold tracking-[0.16em] text-white/25"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl font-bold tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-muted">
                    {service.blurb}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold text-white/70"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="mt-auto inline-flex items-center gap-1.5 pt-7 text-[13px] font-bold text-white/60 transition-colors hover:text-brand"
                  >
                    Explore
                    <ArrowRight
                      size={15}
                      strokeWidth={2.5}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                    <span className="sr-only">{service.title}</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Extras — offered, deliberately not headlined */}
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-[var(--radius-card)] border border-line bg-ink-soft px-6 py-5">
            <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand">
              Also available
            </span>
            {alsoAvailable.map((item) => (
              <span key={item} className="text-[13px] text-muted">
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
