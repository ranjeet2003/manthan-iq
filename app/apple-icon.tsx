import { ImageResponse } from "next/og";
import { iconArt, logoColors } from "@/lib/logo-art";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Full-bleed square: iOS applies its own rounded corners.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: logoColors.black }}>
        <svg width="180" height="180" viewBox={`0 0 ${iconArt.size} ${iconArt.size}`}>
          <circle {...iconArt.circle} fill={logoColors.white} />
          <path d={iconArt.hindi} fill={logoColors.red} />
        </svg>
      </div>
    ),
    size,
  );
}
