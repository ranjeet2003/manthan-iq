import { Info, SearchX } from "lucide-react";
import { cn } from "@/lib/utils";

/** Honest, unobtrusive notice for demo / placeholder content. */
export function DemoNote({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-start gap-2 rounded-btn border border-dashed border-saffron-400/60 bg-saffron-50 px-3.5 py-2.5 text-[0.8125rem] leading-relaxed text-saffron-800",
        className,
      )}
    >
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-card border border-dashed border-line-strong bg-surface px-6 py-14 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-navy-50 text-navy-700">
        <SearchX className="size-6" aria-hidden="true" />
      </span>
      <p className="mt-4 text-lg font-semibold text-navy-900">{title}</p>
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/** Filter chip used across explorers */
export function Chip({
  active,
  children,
  className,
  ...props
}: React.ComponentProps<"button"> & { active?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm font-semibold transition-colors",
        active
          ? "border-navy-900 bg-navy-900 text-white"
          : "border-line-strong bg-surface text-navy-800 hover:border-navy-200 hover:bg-navy-50",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
