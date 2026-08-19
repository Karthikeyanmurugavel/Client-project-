import { site, socials, services } from "@/data/site";

// LocalBusiness structured data. Desha sells local SEO, so the site should
// demonstrate it — this is what puts her in Google's local results and rich
// snippets rather than relying on plain page text.
export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.tagline,
    description: site.description,
    url: site.url,
    email: site.email,
    telephone: `+${site.phoneRaw}`,
    priceRange: "$$",
    areaServed: { "@type": "Country", name: "India" },
    address: {
      "@type": "PostalAddress",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    sameAs: socials
      .filter((s) => s.href.startsWith("http") && !s.href.includes("wa.me"))
      .map((s) => s.href),
    founder: { "@type": "Person", name: site.name },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital marketing services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.blurb },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      // Content is our own static data, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
