import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

// The full-bleed lime break from the reference — the one place the palette flips.
export default function LimeCta() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-brand py-20 text-ink sm:py-24"
    >
      {/* Oversized decorative glyph, echoing the hero wordmark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -bottom-24 text-[16rem] leading-none font-extrabold tracking-[-0.05em] text-ink/[0.07] select-none sm:text-[22rem]"
      >
        {"//"}
      </span>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-white/25 blur-[90px]"
      />

      <Container className="relative">
        <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-16">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-ink/60">
              Pricing
            </p>
            <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">
              Let&apos;s make your brand impossible to ignore.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-relaxed text-ink/75">
              Packages are being finalised. Until then, tell me what you sell and
              what you want more of, and I will send back a written quote with a
              fixed monthly price — no retainer lock-in.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="#contact" variant="onLime">
                Request a quote
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
