import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-[15px] font-bold transition-all duration-200 whitespace-nowrap";

const variants = {
  // Lime pill — the primary action, straight from the reference
  primary:
    "bg-brand text-ink px-6 py-3 hover:bg-white hover:-translate-y-0.5 active:translate-y-0",
  // Outlined dark pill — the secondary "View Work" treatment
  outline:
    "border border-white/25 bg-ink/60 text-white px-6 py-3 backdrop-blur hover:border-brand hover:text-brand hover:-translate-y-0.5",
  // On the full-bleed lime section, colours invert
  onLime:
    "bg-ink text-white px-6 py-3 hover:bg-white hover:text-ink hover:-translate-y-0.5",
  ghost: "text-white/70 px-2 py-1 hover:text-brand",
};

export default function Button({
  href = "#",
  variant = "primary",
  icon = "right",
  className = "",
  children,
  ...props
}) {
  const Icon = icon === "up" ? ArrowUpRight : ArrowRight;
  const external = href.startsWith("http") || href.startsWith("mailto:");

  const content = (
    <>
      {children}
      {icon !== "none" && <Icon size={17} strokeWidth={2.5} aria-hidden="true" />}
    </>
  );

  const classes = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}
