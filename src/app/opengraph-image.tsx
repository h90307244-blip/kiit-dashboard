import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.role} portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B0D10",
          backgroundImage:
            "radial-gradient(circle at 12% 0%, rgba(16,185,129,0.16), transparent 46%), linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 64px 64px, 64px 64px",
          padding: "64px 72px",
          color: "#E8ECF1",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 56,
                height: 56,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.14)",
                backgroundColor: "#12161C",
                color: "#34D399",
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              {siteConfig.initials}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontSize: 20, fontWeight: 600 }}>{siteConfig.name}</span>
              <span
                style={{
                  fontSize: 13,
                  color: "#9AA4B2",
                  letterSpacing: 3,
                  textTransform: "uppercase",
                }}
              >
                {siteConfig.role}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              border: "1px solid rgba(16,185,129,0.3)",
              backgroundColor: "rgba(16,185,129,0.1)",
              borderRadius: 999,
              padding: "10px 18px",
              color: "#34D399",
              fontSize: 14,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            <div style={{ width: 7, height: 7, borderRadius: 999, backgroundColor: "#10B981" }} />
            API online
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 940 }}>
          <div
            style={{
              fontSize: 66,
              lineHeight: 1.02,
              fontWeight: 650,
              letterSpacing: -3.5,
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            <span>I build software that&nbsp;</span>
            <span style={{ color: "#10B981" }}>holds up</span>
            <span>&nbsp;under load.</span>
          </div>
          <div style={{ fontSize: 21, color: "#9AA4B2", lineHeight: 1.5, maxWidth: 820 }}>
            {`Full-stack product engineering, distributed systems, and honest benchmarks. B.Tech CSE · ${siteConfig.university}.`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 26,
            color: "#707B8D",
            fontSize: 14,
            letterSpacing: 2.5,
            textTransform: "uppercase",
          }}
        >
          <span>Next.js · TypeScript · PostgreSQL · GSAP</span>
          <span>{siteConfig.availability}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
