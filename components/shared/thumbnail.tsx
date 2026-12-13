import { Play } from "lucide-react";
import type { IconKey, ThumbTheme } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

export const themeColors: Record<ThumbTheme, { bg: string; tint: string }> = {
  navy: { bg: "#142B45", tint: "#203D5C" },
  teal: { bg: "#1D5560", tint: "#246A77" },
  maroon: { bg: "#6E2B33", tint: "#843842" },
  forest: { bg: "#2D5A43", tint: "#386E53" },
  indigo: { bg: "#33407A", tint: "#404F92" },
  plum: { bg: "#5A3360", tint: "#6D4074" },
  ochre: { bg: "#8A5A14", tint: "#A06C1E" },
  slate: { bg: "#3B4756", tint: "#4A5869" },
};

interface ThumbnailProps {
  theme: ThumbTheme;
  icon: IconKey;
  label: string;
  title: string;
  variant?: "course" | "video" | "series";
  meta?: string;
  className?: string;
  /** Larger type for hero / featured placements */
  size?: "md" | "lg";
}

/**
 * Branded, generated thumbnail. Pure SVG/CSS — no network images, zero CLS
 * (fixed aspect ratio), crisp at every size. Decorative: the surrounding card
 * carries the accessible text, so the visual itself is aria-hidden.
 */
export function Thumbnail({
  theme,
  icon,
  label,
  title,
  variant = "course",
  meta,
  className,
  size = "md",
}: ThumbnailProps) {
  const colors = themeColors[theme];
  // Covers show the main title only; the card beside them carries the full one.
  // If the main title just repeats the badge ("गहन मंथन"), show the subtitle instead.
  const [mainTitle, subTitle] = title.split(" — ");
  const coverTitle = subTitle && mainTitle === label ? subTitle : mainTitle;
  return (
    <div
      aria-hidden="true"
      className={cn(
        "@container relative isolate aspect-[16/9] w-full overflow-hidden text-white select-none",
        className,
      )}
      style={{ backgroundColor: colors.bg }}
    >
      {/* Concentric arches — the Manthan IQ motif */}
      <svg
        className="absolute -right-[12%] -bottom-[38%] h-[120%] w-auto opacity-[0.16]"
        viewBox="0 0 200 200"
        fill="none"
      >
        {[90, 72, 54, 36].map((r) => (
          <path
            key={r}
            d={`M${100 - r} 200V${100}a${r} ${r} 0 0 1 ${r * 2} 0V200`}
            stroke="white"
            strokeWidth="1.6"
          />
        ))}
      </svg>
      <div
        className="absolute inset-y-0 left-0 w-[58%] opacity-60"
        style={{
          background: `linear-gradient(90deg, ${colors.bg} 30%, transparent)`,
        }}
      />
      <div
        className="absolute top-0 left-0 h-[3px] w-[22%] bg-saffron-500"
      />

      <div className="relative flex h-full flex-col justify-between p-[6.5cqw]">
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full bg-white/14 px-[2.6cqw] py-[1.2cqw] text-[3.1cqw] font-bold ring-1 ring-white/20 ring-inset">
            {label}
          </span>
          <span
            className="grid size-[11cqw] place-items-center rounded-full"
            style={{ backgroundColor: colors.tint }}
          >
            <Icon name={icon} className="size-[5.6cqw] text-saffron-400" strokeWidth={1.75} />
          </span>
        </div>

        <div className="max-w-[78%]">
          <p
            className={cn(
              "line-clamp-2 font-display leading-[1.35] font-bold",
              size === "lg" ? "text-[6.4cqw]" : "text-[5.6cqw]",
            )}
          >
            {coverTitle}
          </p>
          <p className="mt-[1.8cqw] flex items-center gap-[1.6cqw] text-[2.9cqw] font-semibold text-white/70">
            <span className="inline-block size-[1.6cqw] rounded-full bg-saffron-500" />
            Manthan IQ{meta ? ` · ${meta}` : ""}
          </p>
        </div>
      </div>

      {variant === "video" && (
        <span className="absolute right-[6.5cqw] bottom-[6.5cqw] grid size-[13cqw] place-items-center rounded-full bg-white/95 text-navy-900 shadow-float transition-transform duration-300 group-hover:scale-105">
          <Play className="ml-[0.6cqw] size-[5.6cqw] fill-current" />
        </span>
      )}
    </div>
  );
}
