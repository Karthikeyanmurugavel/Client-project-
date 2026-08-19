"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import SocialIcon from "@/components/ui/SocialIcon";
import { site, whatsappHref } from "@/data/site";

// Mobile-only action bar. Most visitors land here on a phone from the
// Instagram bio link, so the way to message Desha should never be more
// than a thumb-tap away. Hidden until the hero is scrolled past, so it
// does not cover the hero's own buttons.
export default function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 620);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-line)] bg-ink/90 backdrop-blur-xl transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      // Keep clear of the iOS home indicator
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-3 px-4 pt-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={show ? 0 : -1}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-[15px] font-extrabold text-ink transition-colors active:bg-white"
        >
          <SocialIcon name="whatsapp" size={18} />
          Message on WhatsApp
        </a>
        <a
          href={`tel:+${site.phoneRaw}`}
          tabIndex={show ? 0 : -1}
          aria-label={`Call ${site.name} on ${site.phone}`}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] bg-ink-card text-white transition-colors active:border-brand active:text-brand"
        >
          <Phone size={19} strokeWidth={2} />
        </a>
      </div>
    </div>
  );
}
