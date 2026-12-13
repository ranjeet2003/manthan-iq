import { cn } from "@/lib/utils";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  breadcrumbs: Crumb[];
  children?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}

/** Shared header for inner pages — ruled paper background with an arch motif. */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
  aside,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden border-b border-line bg-paper-deep",
        className,
      )}
    >
      <div aria-hidden="true" className="bg-ruled absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_95%)]" />
      <svg
        aria-hidden="true"
        className="absolute -right-24 -bottom-40 -z-10 hidden h-[460px] w-auto text-navy-900/[0.06] lg:block"
        viewBox="0 0 200 200"
        fill="none"
      >
        {[96, 78, 60, 42].map((r) => (
          <path
            key={r}
            d={`M${100 - r} 200V100a${r} ${r} 0 0 1 ${r * 2} 0V200`}
            stroke="currentColor"
            strokeWidth="1.2"
          />
        ))}
      </svg>
      <div className="container-page py-10 sm:py-14">
        <Breadcrumbs items={breadcrumbs} />
        <div
          className={cn(
            "mt-6 grid gap-8",
            aside && "lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end",
          )}
        >
          <div className="max-w-3xl">
            {eyebrow && (
              <p className="mb-3 inline-flex items-center gap-2.5 text-[0.8125rem] font-bold text-saffron-700">
                <span aria-hidden="true" className="h-px w-6 bg-current" />
                {eyebrow}
              </p>
            )}
            <h1 className="font-display text-[2rem] leading-[1.3] font-bold tracking-[-0.01em] text-navy-900 sm:text-[2.6rem]">
              {title}
            </h1>
            {description && (
              <p className="mt-4 max-w-2xl text-base leading-[1.85] text-muted sm:text-[1.0625rem]">
                {description}
              </p>
            )}
          </div>
          {aside}
        </div>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
