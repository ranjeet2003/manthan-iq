import { ImageResponse } from "next/og";
import { logoArt, logoColors } from "@/lib/logo-art";

export const alt = "Manthan IQ — Hindi-medium preparation for UP competitive exams";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The built-in OG font has no Devanagari glyphs, so this card uses English copy.
export default function OpengraphImage() {
  const arches = [260, 210, 160, 110];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#142B45",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <svg
          width="640"
          height="630"
          viewBox="0 0 640 630"
          style={{ position: "absolute", right: 0, top: 0 }}
        >
          <circle cx="400" cy="250" r="120" fill="#D99A36" />
          {arches.map((r) => (
            <path
              key={r}
              d={`M${400 - r} 630V${250}a${r} ${r} 0 0 1 ${r * 2} 0V630`}
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.14"
              strokeWidth="2"
            />
          ))}
        </svg>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "72px 80px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: 5,
              borderRadius: 15,
              background: logoColors.white,
            }}
          >
            <svg width="179" height="100" viewBox={`0 0 ${logoArt.width} ${logoArt.height}`}>
              <rect width={logoArt.width} height={logoArt.height} rx={logoArt.radius} fill={logoColors.black} />
              <ellipse {...logoArt.ellipse} fill={logoColors.white} />
              <path d={logoArt.hindi} fill={logoColors.red} />
              <path d={logoArt.english} fill={logoColors.black} />
            </svg>
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 720 }}>
            <div style={{ display: "flex", width: 72, height: 6, background: "#D99A36", borderRadius: 3, marginBottom: 28 }} />
            <div style={{ display: "flex", fontSize: 62, fontWeight: 800, color: "#ffffff", lineHeight: 1.12, letterSpacing: -1.5 }}>
              Hindi-medium preparation for UP competitive exams
            </div>
            <div style={{ display: "flex", fontSize: 28, color: "rgba(255,255,255,0.72)", marginTop: 26 }}>
              UPPCS · RO/ARO · UPSSSC PET · BEO · TGT/PGT · Super TET
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 26, fontWeight: 700, color: "#E6B467" }}>manthaniq.in</div>
        </div>
      </div>
    ),
    size,
  );
}
