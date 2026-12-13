import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "default" | "light";
  as?: "h1" | "h2";
  className?: string;
  action?: React.ReactNode;
  id?: string;
}

/**
 * Consistent section header: saffron rule + eyebrow, serif Hindi title,
 * muted description and an optional right-aligned action.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  as: Tag = "h2",
  className,
  action,
  id,
}: SectionHeadingProps) {
  const light = tone === "light";
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        action && align === "left" && "md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && (
          <p
            className={cn(
              "mb-3 inline-flex items-center gap-2.5 text-[0.8125rem] font-bold",
              light ? "text-saffron-400" : "text-saffron-700",
            )}
          >
            <span aria-hidden="true" className="h-px w-6 bg-current" />
            {eyebrow}
          </p>
        )}
        <Tag
          id={id}
          className={cn(
            "font-display text-[1.75rem] leading-[1.35] font-bold tracking-[-0.01em] sm:text-[2.1rem]",
            light ? "text-white" : "text-navy-900",
          )}
        >
          {title}
        </Tag>
        {description && (
          <p
            className={cn(
              "mt-3.5 text-base leading-[1.8] sm:text-[1.0625rem]",
              light ? "text-white/70" : "text-muted",
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
