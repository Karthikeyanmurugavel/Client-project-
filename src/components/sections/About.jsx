import Image from "next/image";
import { Check } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";

// TODO(desha): replace with real credentials once the client sends them —
// Meta Blueprint, Google Ads, HubSpot, coursework, etc.
const points = [
  "Meta Ads Manager — campaign setup, targeting and creative testing",
  "Plain-English monthly reporting, not screenshots of dashboards",
  "Direct contact throughout — no account managers in between",
  "Written scope and pricing agreed before any work starts",
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            {/* Contextual workspace imagery. When the client sends a real
                portrait, swap this src — do not present stock people as her. */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-shell)] border border-line sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src="/img/analytics.jpg"
                alt="Campaign performance dashboard on a laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
              <div className="absolute -top-20 -right-16 h-64 w-64 rounded-full bg-brand/20 blur-[90px]" />

              {/* Floating metric card — a small proof-of-craft detail */}
              <div className="absolute right-5 bottom-5 left-5 rounded-2xl border border-white/12 bg-ink/70 p-5 backdrop-blur-xl">
                <p className="text-[11px] font-bold tracking-[0.14em] text-brand uppercase">
                  What gets reported
                </p>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {[
                    ["Reach", "Impressions"],
                    ["Cost", "Per enquiry"],
                    ["Result", "Leads won"],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <p className="text-sm font-extrabold text-white">{k}</p>
                      <p className="text-[11px] text-white/50">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="mb-3 text-xs font-bold tracking-[0.18em] text-brand uppercase">
                About
              </p>
              <h2 className="text-gradient text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-balance">
                Marketing help without the agency mark-up.
              </h2>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted">
                I am {site.name}, and I run {site.tagline} out of{" "}
                {site.location}. I work with small businesses — restaurants,
                salons, gyms, local shops — that need someone to actually run
                their ads and social content rather than explain why it is
                complicated.
              </p>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
                You work with me directly, on a small number of accounts at a
                time. That means quick replies, honest reporting, and campaigns
                that get watched rather than set and forgotten.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-8 space-y-3">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15">
                      <Check size={12} strokeWidth={3} className="text-brand" />
                    </span>
                    <span className="text-[14px] leading-relaxed text-white/75">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <Button href="#contact">Book a free call</Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
