import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { absoluteUrl } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { JsonLd } from "./json-ld";

export interface Crumb {
  label: string;
  href?: string;
}

/** Visible breadcrumb trail + BreadcrumbList structured data. */
export function Breadcrumbs({
  items,
  tone = "default",
  className,
}: {
  items: Crumb[];
  tone?: "default" | "light";
  className?: string;
}) {
  const trail: Crumb[] = [{ label: "होम", href: "/" }, ...items];
  const light = tone === "light";

  return (
    <>
      <nav aria-label="ब्रेडक्रम्ब" className={className}>
        <ol className="flex flex-wrap items-center gap-1.5 text-[0.8125rem]">
          {trail.map((item, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
                {item.href && !last ? (
                  <Link
                    href={item.href}
                    className={cn(
                      "transition-colors",
                      light ? "text-white/65 hover:text-white" : "text-muted hover:text-navy-900",
                    )}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={last ? "page" : undefined}
                    className={cn(
                      "line-clamp-1 font-medium",
                      light ? "text-white" : "text-navy-900",
                    )}
                  >
                    {item.label}
                  </span>
                )}
                {!last && (
                  <ChevronRight
                    aria-hidden="true"
                    className={cn("size-3.5", light ? "text-white/40" : "text-faint")}
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.label,
            ...(item.href ? { item: absoluteUrl(item.href) } : {}),
          })),
        }}
      />
    </>
  );
}
