import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// The share card shown when this link is pasted into WhatsApp, Instagram DMs
// or LinkedIn — which is how most people will first receive it.
export const alt = `${site.tagline} — marketing that turns visitors into customers`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          // Satori has no blur filter, so the hero's lime bloom is expressed
          // as a corner gradient instead of a blurred circle.
          backgroundImage:
            "linear-gradient(125deg, #0e0e0e 48%, #1d2011 78%, #2b3016 100%)",
          padding: "72px",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", gap: 7 }}>
            <div
              style={{
                width: 20,
                height: 52,
                background: "#d7df58",
                transform: "skewX(-14deg)",
              }}
            />
            <div
              style={{
                width: 20,
                height: 52,
                background: "#d7df58",
                transform: "skewX(-14deg)",
              }}
            />
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "-0.02em",
            }}
          >
            {site.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 68,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            maxWidth: 940,
          }}
        >
          Marketing that turns visitors into paying customers.
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", fontSize: 26, color: "#a1a1a1" }}>
            Meta Ads · Social Media · Local SEO · Copywriting
          </div>
          <div
            style={{
              display: "flex",
              background: "#d7df58",
              color: "#0e0e0e",
              fontSize: 24,
              fontWeight: 800,
              padding: "14px 30px",
              borderRadius: 9999,
            }}
          >
            {site.location}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
