import Link from "next/link";
import { cn } from "@/lib/utils";
import { logoArt, logoColors } from "@/lib/logo-art";
import { siteConfig } from "@/data/site";

/**
 * The "मंथन / The Manthan" logo artwork. Size it with a height class; the width
 * follows. `framed` adds a white border so the black tile stays visible on
 * dark backgrounds.
 */
export function LogoMark({ className, framed = false }: { className?: string; framed?: boolean }) {
  const { width, height, radius, ellipse, hindi, english } = logoArt;
  const frame = framed ? 12 : 0;

  return (
    <svg
      viewBox={`${-frame} ${-frame} ${width + frame * 2} ${height + frame * 2}`}
      className={cn("h-12 w-auto shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      {framed && (
        <rect
          x={-frame}
          y={-frame}
          width={width + frame * 2}
          height={height + frame * 2}
          rx={radius + frame}
          fill={logoColors.white}
        />
      )}
      <rect width={width} height={height} rx={radius} fill={logoColors.black} />
      <ellipse {...ellipse} fill={logoColors.white} />
      <path d={hindi} fill={logoColors.red} />
      <path d={english} fill={logoColors.black} />
    </svg>
  );
}

export function Logo({
  className,
  inverted = false,
  showTagline = false,
  onClick,
}: {
  className?: string;
  /** Set on dark backgrounds */
  inverted?: boolean;
  showTagline?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      aria-label="मंथन The Manthan — होम"
      onClick={onClick}
      className={cn("inline-flex shrink-0 flex-col items-start gap-3", className)}
    >
      <LogoMark framed={inverted} className={showTagline ? "h-20" : undefined} />
      {showTagline && (
        <span
          className={cn(
            "font-hindi text-sm leading-none font-medium",
            inverted ? "text-white/70" : "text-muted",
          )}
        >
          {siteConfig.tagline}
        </span>
      )}
    </Link>
  );
}
