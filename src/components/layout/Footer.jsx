import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import SocialIcon from "@/components/ui/SocialIcon";
import { site, socials, nav, services } from "@/data/site";

export default function Footer() {
  return (
    // Extra bottom padding on mobile so the sticky CTA bar never covers the
    // legal line.
    <footer className="mt-auto border-t border-line bg-ink-soft pt-16 pb-28 lg:pb-8">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2 text-brand">
              <Logo size={26} />
              <span className="text-base font-extrabold tracking-tight text-white">
                {site.tagline}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-muted">
              {site.description}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((social) => (
                <a
                    key={social.label}
                    href={social.href}
                    target={
                      social.href.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-white/70 transition-colors hover:border-brand hover:bg-brand hover:text-ink"
                  >
                  <SocialIcon name={social.icon} size={17} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[...nav.left, ...nav.right].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[14px] text-muted transition-colors hover:text-brand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.title}>
                  <a
                    href="#services"
                    className="text-[14px] text-muted transition-colors hover:text-brand"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-white/35">
            © {new Date().getFullYear()} {site.tagline}. All rights reserved.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="text-[13px] text-white/35 transition-colors hover:text-brand"
          >
            {site.email}
          </a>
        </div>
      </Container>
    </footer>
  );
}
