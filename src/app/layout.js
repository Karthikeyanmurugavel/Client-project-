import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { site } from "@/data/site";
import JsonLd from "@/components/JsonLd";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.tagline} — Marketing That Turns Visitors Into Customers`,
    template: `%s | ${site.tagline}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  keywords: [
    "digital marketing",
    "Meta ads",
    "Instagram ads",
    "social media management",
    "local SEO",
    "Tamil Nadu",
  ],
  openGraph: {
    title: `${site.tagline}`,
    description: site.description,
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: site.tagline,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#0e0e0e",
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: browser extensions inject attributes onto
    // <html> before React hydrates, which React otherwise reports as a
    // mismatch. Scoped to this element's own attributes — real mismatches
    // inside the tree are still reported.
    <html
      lang="en"
      className={`${jakarta.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        {/* Without JS the reveal wrappers would stay at opacity:0, hiding every
            section below the hero. Force them visible instead. */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col bg-ink text-white">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-2 focus:text-sm focus:font-bold focus:text-ink"
        >
          Skip to content
        </a>
        {/* Film grain over the whole page — keeps large dark areas from
            reading as flat blocks of colour. */}
        <div className="grain-layer" aria-hidden="true" />
        {children}
        <JsonLd />
        <Analytics />
      </body>
    </html>
  );
}
