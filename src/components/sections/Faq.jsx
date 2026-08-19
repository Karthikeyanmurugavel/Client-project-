import { Plus } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { faq, whatsappHref } from "@/data/site";

// Built on native <details>/<summary>: keyboard accessible, findable by
// in-page search, and it still opens if JavaScript never loads.
export default function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="The questions everyone asks first."
          aside="If yours is not here, message me and ask — a straight answer costs you nothing."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
            {faq.map((item, i) => (
              <Reveal key={item.q} delay={i * 0.05}>
                <details name="faq" className="group py-1">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[16px] font-bold tracking-tight transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] text-white/60 transition-all duration-300 group-open:rotate-45 group-open:border-brand/50 group-open:bg-brand/10 group-open:text-brand"
                    >
                      <Plus size={15} strokeWidth={2.5} />
                    </span>
                  </summary>
                  <p className="max-w-2xl pr-12 pb-6 text-[14px] leading-relaxed text-muted">
                    {item.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>

          {/* Ask-anything panel — catches the question the list did not answer */}
          <Reveal delay={0.15}>
            <aside className="rounded-[var(--radius-card)] border border-[var(--color-line)] bg-ink-card p-7 lg:sticky lg:top-28">
              <h3 className="text-lg font-bold tracking-tight">
                Still not sure?
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                Tell me what you sell and what you want more of. If I am not the
                right fit, I will say so — and point you somewhere better.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={whatsappHref}>Ask on WhatsApp</Button>
              </div>
            </aside>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
