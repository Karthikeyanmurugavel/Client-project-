import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-12 sm:pt-32">
      {/* Faint structural grid, fading out down the page */}
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0" />

      {/* Oversized wordmark sitting behind the hero card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-14 flex justify-center select-none"
      >
        <span className="whitespace-nowrap text-[clamp(5rem,17vw,15rem)] font-extrabold leading-none tracking-[-0.04em] text-white/[0.05]">
          {site.name.toUpperCase()}
        </span>
      </div>

      <Container className="relative">
        <div className="relative overflow-hidden rounded-[var(--radius-shell)] border border-white/15 shadow-[0_50px_140px_-30px_rgba(0,0,0,0.95)]">
          {/* Inner hairline gives the border a machined, two-tone edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 rounded-[var(--radius-shell)] ring-1 ring-white/10 ring-inset"
          />

          <div className="relative">
            <Image
              src="/img/hero.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover object-center"
            />

            {/* Legibility stack — the reference darkens the left half hard */}
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/50" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <div className="absolute inset-0 bg-ink/35" />
            {/* Lime bloom, top right */}
            <div className="absolute -top-28 right-0 h-96 w-96 rounded-full bg-brand/20 blur-[110px]" />

            <div className="relative z-20 px-6 pt-16 pb-6 sm:px-10 sm:pt-24 md:px-14 md:pt-32">
              {/* Availability pill */}
              <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
                </span>
                <span className="text-[11px] font-bold tracking-[0.14em] text-white/80 uppercase">
                  Available for new projects
                </span>
              </div>

              <h1 className="text-gradient max-w-4xl text-[clamp(2rem,5.2vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-balance">
                {site.pronoun} Build Data-Driven Marketing Systems That Turn
                Visitors Into Paying Customers
              </h1>

              {/* Bottom bar: copy left, actions right */}
              <div className="mt-16 flex flex-col gap-7 border-t border-white/12 pt-7 sm:mt-24 md:mt-32 md:flex-row md:items-center md:justify-between md:gap-12">
                <p className="max-w-md text-[14px] leading-relaxed text-white/75">
                  Meta ads, social content and local SEO for small businesses —
                  so the people who find you actually get in touch.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Button href="#contact">Get Started</Button>
                  <Button href="#work" variant="outline" icon="up">
                    View Work
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
