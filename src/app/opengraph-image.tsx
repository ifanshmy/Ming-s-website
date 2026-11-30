import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}, ${site.role}`;

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 80,
          background: site.og.blush,
          color: site.og.ink,
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: site.og.accent }}>
          Engineering portfolio
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, lineHeight: 0.95, fontStyle: "italic", display: "flex" }}>
            {site.firstName}
            <span style={{ color: site.og.accent }}>.</span>
          </div>
          <div style={{ fontSize: 34, marginTop: 28, maxWidth: 900 }}>{`${site.role} · UKM`}</div>
        </div>
      </div>
    ),
    size,
  );
}
