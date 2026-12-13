"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Search, X } from "lucide-react";
import type { ArticleCategory, ArticleSummary } from "@/lib/types";
import { useUrlFilters } from "@/lib/use-url-filters";
import { cn, formatDateHi, normalize } from "@/lib/utils";
import { EmptyState } from "@/components/shared/misc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type CategoryOption = { id: ArticleCategory; label: string };

interface Filters {
  q: string;
  category: ArticleCategory | "all";
}

const defaults: Filters = { q: "", category: "all" };

const hiMonthsShort = ["जन.", "फ़र.", "मार्च", "अप्रै.", "मई", "जून", "जुला.", "अग.", "सित.", "अक्टू.", "नव.", "दिस."];

function makeParse(categories: CategoryOption[]) {
  return (p: URLSearchParams): Filters => {
    const category = p.get("category");
    return {
      q: p.get("q") ?? "",
      category: categories.some((c) => c.id === category) ? (category as ArticleCategory) : "all",
    };
  };
}

function serialize(f: Filters) {
  return { q: f.q.trim() || undefined, category: f.category !== "all" ? f.category : undefined };
}

interface Props {
  articles: ArticleSummary[];
  categories: CategoryOption[];
  syncUrl?: boolean;
}

export function ArticleExplorer({ articles, categories, syncUrl = false }: Props) {
  return syncUrl ? (
    <Synced articles={articles} categories={categories} />
  ) : (
    <Local articles={articles} categories={categories} />
  );
}

function Synced({ articles, categories }: Props) {
  const [parse] = useState(() => makeParse(categories));
  const [filters, update] = useUrlFilters(parse, serialize);
  return <View articles={articles} categories={categories} filters={filters} update={update} />;
}

function Local({ articles, categories }: Props) {
  const [filters, setFilters] = useState(defaults);
  return (
    <View
      articles={articles}
      categories={categories}
      filters={filters}
      update={(p) => setFilters((f) => ({ ...f, ...p }))}
    />
  );
}

function View({
  articles,
  categories,
  filters,
  update,
}: Props & { filters: Filters; update: (patch: Partial<Filters>) => void }) {
  const labelOf = (id: ArticleCategory) => categories.find((c) => c.id === id)?.label ?? id;

  const results = useMemo(() => {
    const q = normalize(filters.q);
    return articles.filter((a) => {
      if (filters.category !== "all" && a.category !== filters.category) return false;
      if (!q) return true;
      return normalize(`${a.title} ${a.excerpt} ${a.tags.join(" ")} ${a.syllabusTag}`).includes(q);
    });
  }, [articles, filters]);

  const browsing = filters.category === "all" && !filters.q;
  const lead = browsing ? (results.find((a) => a.featured) ?? results[0]) : undefined;
  const list = lead ? results.filter((a) => a.slug !== lead.slug) : results;

  return (
    <div>
      <div className="flex flex-col gap-4 border-b-2 border-navy-900">
        <div
          role="group"
          aria-label="करंट अफ़ेयर्स श्रेणियाँ"
          className="no-scrollbar -mb-0.5 flex gap-1 overflow-x-auto"
        >
          {[{ id: "all" as const, label: "सभी" }, ...categories].map((c) => {
            const active = filters.category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => update({ category: c.id })}
                className={cn(
                  "shrink-0 border-b-[3px] px-3 pt-2 pb-3 text-[0.9375rem] font-semibold whitespace-nowrap transition-colors",
                  active
                    ? "border-saffron-500 text-navy-900"
                    : "border-transparent text-muted hover:text-navy-900",
                )}
              >
                {c.label}
              </button>
            );
          })}
        </div>
        {/* Search sits above the tabs so all categories fit on one row. */}
        <div className="relative order-first sm:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-[18px] -translate-y-1/2 text-faint" aria-hidden="true" />
          <Input
            type="search"
            value={filters.q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="लेख या विषय खोजें…"
            aria-label="लेख खोजें"
            className="h-10 pr-9 pl-10"
          />
          {filters.q && (
            <button
              type="button"
              onClick={() => update({ q: "" })}
              className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-navy-50"
              aria-label="खोज साफ़ करें"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {results.length} लेख मिले
      </p>

      {lead && (
        <article className="grid gap-6 border-b border-line py-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-bold text-saffron-700">
              मुख्य लेख · {labelOf(lead.category)}
            </p>
            <h2 className="mt-3 font-display text-[1.7rem] leading-[1.4] font-bold text-navy-900 sm:text-[2.1rem]">
              <Link href={`/current-affairs/${lead.slug}`} className="hover:text-navy-700">
                {lead.title}
              </Link>
            </h2>
            <p className="mt-3 max-w-2xl font-hindi text-[1.0625rem] leading-[1.9] text-[#3a4552]">{lead.excerpt}</p>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-faint">
              <span>{formatDateHi(lead.date)}</span>
              <span>·</span>
              <span>{lead.readMinutes} मिनट</span>
              <span>·</span>
              <span>{lead.syllabusTag}</span>
            </p>
          </div>
          <div className="flex items-end">
            <Button asChild>
              <Link href={`/current-affairs/${lead.slug}`}>
                पढ़ें
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </article>
      )}

      {list.length > 0 ? (
        <ul className="divide-y divide-line">
          {list.map((a) => {
            const [, m, d] = a.date.split("-").map(Number);
            return (
              <li key={a.slug}>
                <article className="group grid grid-cols-[56px_minmax(0,1fr)] gap-4 py-6 sm:grid-cols-[72px_minmax(0,1fr)] sm:gap-6">
                  <time dateTime={a.date} className="flex flex-col items-center border-r border-line pr-4 sm:pr-6">
                    <span className="font-display text-[1.75rem] leading-none font-bold text-navy-900 tabular">{d}</span>
                    <span className="mt-1 text-xs font-semibold text-muted">{hiMonthsShort[m - 1]}</span>
                  </time>
                  <div>
                    <p className="text-xs font-bold text-saffron-700">
                      {labelOf(a.category)} <span className="font-medium text-faint">· {a.syllabusTag}</span>
                    </p>
                    <h3 className="mt-1.5 font-display text-[1.2rem] leading-[1.5] font-bold text-navy-900 sm:text-[1.3rem]">
                      <Link href={`/current-affairs/${a.slug}`} className="group-hover:text-navy-700">
                        {a.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[0.9375rem] leading-[1.8] text-muted">{a.excerpt}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="mr-1 inline-flex items-center gap-1 text-xs text-faint">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {a.readMinutes} मिनट
                      </span>
                      {a.tags.slice(0, 3).map((t) => (
                        <span key={t} className="rounded-full bg-paper-deep px-2 py-0.5 text-[0.6875rem] font-semibold text-navy-800">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      ) : (
        !lead && (
          <div className="mt-8">
            <EmptyState
              title="कोई लेख नहीं मिला"
              description="दूसरा खोज शब्द आज़माएँ या सभी श्रेणियाँ देखें।"
              action={
                <Button variant="outline" onClick={() => update(defaults)}>
                  सभी लेख देखें
                </Button>
              }
            />
          </div>
        )
      )}
    </div>
  );
}
