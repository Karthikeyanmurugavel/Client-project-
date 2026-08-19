import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SocialIcon from "@/components/ui/SocialIcon";
import { socials, site } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand">
            Contact
          </p>
          <h2 className="text-[clamp(1.9rem,4.5vw,3.25rem)] font-extrabold leading-[1.06] tracking-[-0.025em]">
            Tell me what you want more of.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">
            WhatsApp is the fastest way to reach me — usually a reply the same
            day. No pitch deck, just a short call to see whether I can help.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {socials.map((social, i) => (
            <Reveal key={social.label} delay={i * 0.06}>
                <a
                  href={social.href}
                  target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex h-full items-center gap-4 rounded-[var(--radius-card)] border border-line bg-ink-card p-6 transition-colors duration-300 hover:border-brand/50"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/12 text-brand transition-colors group-hover:bg-brand group-hover:text-ink">
                    <SocialIcon name={social.icon} size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-bold">
                      {social.label}
                    </span>
                    <span className="block truncate text-[13px] text-muted">
                      {social.handle}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-white/30 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                    aria-hidden="true"
                  />
                </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-8 text-[13px] text-white/40">
            Based in {site.location}. Available for remote work across India.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
