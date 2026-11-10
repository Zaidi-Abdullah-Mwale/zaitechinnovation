import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Zaitech Innovation — digital design and technology studio in Lusaka, Zambia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/logo/zaitech-light.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0D2461",
          color: "#ffffff",
          padding: "72px 80px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} alt="" width={212} height={80} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: "-0.03em", maxWidth: 900 }}>
            We build digital solutions that move businesses forward.
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 36, fontSize: 28, color: "rgba(255,255,255,0.65)" }}>
            <div style={{ width: 18, height: 18, borderRadius: 9, background: "#E85E1A", marginRight: 16 }} />
            Websites · Software · Mobile apps · Branding — Lusaka, Zambia
          </div>
        </div>
      </div>
    ),
    size,
  );
}
