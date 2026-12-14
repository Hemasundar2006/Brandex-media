import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "BrandEx Media creative portfolio and case studies";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [logo, portrait] = await Promise.all([
    readFile(join(process.cwd(), "public", "brandex_media_logo.png")),
    readFile(join(process.cwd(), "public", "brandex-hero-portrait.png")),
  ]);

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#0A2E1C", color: "#FFFFFF", overflow: "hidden" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 760, padding: "58px 58px 58px 70px" }}>
        {/* The portfolio uses the existing BrandEx logo. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${logo.toString("base64")}`} alt="" width={210} height={59} style={{ objectFit: "contain", objectPosition: "left" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", color: "#C4E86D", fontSize: 25, letterSpacing: 4, textTransform: "uppercase", marginBottom: 22 }}>Selected work / Portfolio</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3 }}>
            <span>Building brands.</span>
            <span style={{ color: "#C4E86D" }}>Creating stories.</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 23, color: "#E5E5E5" }}>Digital marketing · Branding · Production</div>
      </div>
      <div style={{ display: "flex", width: 440, height: 630, overflow: "hidden" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${portrait.toString("base64")}`} alt="" width={440} height={630} style={{ objectFit: "cover", objectPosition: "center" }} />
      </div>
    </div>,
    size,
  );
}
