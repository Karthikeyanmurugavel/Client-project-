"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { nav, site } from "@/data/site";

const linkClass =
  "text-[11px] font-bold uppercase tracking-[0.14em] text-white/70 transition-colors hover:text-brand";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Stop the page scrolling behind the open mobile drawer.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const allLinks = [...nav.left, ...nav.right];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-ink/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <Container>
        <nav
          className="flex h-[72px] items-center justify-between gap-6"
          aria-label="Main"
        >
          {/* Left links — desktop only */}
          <ul className="hidden flex-1 items-center gap-7 lg:flex">
            {nav.left.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Centred mark */}
          <Link
            href="/"
            className="flex items-center gap-2 text-brand lg:absolute lg:left-1/2 lg:-translate-x-1/2"
            aria-label={`${site.tagline} — home`}
          >
            <Logo />
            <span className="text-sm font-extrabold tracking-tight text-white lg:hidden">
              {site.name}
            </span>
          </Link>

          {/* Right links + CTA — desktop only */}
          <div className="hidden flex-1 items-center justify-end gap-7 lg:flex">
            <ul className="flex items-center gap-7">
              {nav.right.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="rounded-full bg-brand px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-white"
            >
              Contact Us
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </nav>
      </Container>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line bg-ink lg:hidden"
      >
        <Container className="flex flex-col gap-1 py-6">
          {allLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-line py-4 text-lg font-bold text-white/85 transition-colors hover:text-brand"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-5 rounded-full bg-brand px-6 py-3.5 text-center text-sm font-extrabold uppercase tracking-[0.14em] text-ink"
          >
            Contact Us
          </a>
        </Container>
      </div>
    </header>
  );
}
