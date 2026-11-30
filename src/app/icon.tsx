import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";
export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: site.og.soft,
          borderRadius: 120,
          color: site.og.ink,
          fontSize: 340,
          fontStyle: "italic",
        }}
      >
        m<span style={{ color: site.og.accent }}>.</span>
      </div>
    ),
    size,
  );
}
