import { cn } from "@/lib/utils";

const base =
  "optical inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base leading-none font-bold transition-colors [&_svg]:size-5 [&_svg]:shrink-0";

/** Button looks for /v1; used on links and buttons alike. */
export const btn = {
  coral: cn(base, "bg-coral-600 text-white hover:bg-coral-700"),
  sea: cn(base, "bg-sea-700 text-white hover:bg-sea-900"),
  outline: cn(base, "border-2 border-sea-700 text-sea-700 hover:bg-sea-700 hover:text-white"),
  light: cn(base, "bg-white text-sea-900 hover:bg-sea-100"),
  outlineLight: cn(base, "border-2 border-white/50 text-white hover:bg-white hover:text-sea-900"),
};

/** Section title with an optional description and action. */
export function Title({
  title,
  description,
  action,
  center = false,
  light = false,
  id,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  center?: boolean;
  light?: boolean;
  id?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
      )}
    >
      <div className="max-w-3xl">
        <h2
          id={id}
          className={cn(
            "text-[2.125rem] leading-[1.2] font-extrabold text-balance sm:text-[2.75rem] lg:text-[3.25rem]",
            light ? "text-white" : "text-sea-900",
          )}
        >
          {title}
        </h2>
        {description && (
          <p className={cn("mt-4 text-lg leading-[1.65]", light ? "text-sea-100" : "text-muted")}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
