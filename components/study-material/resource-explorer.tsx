"use client";

import { useLayoutEffect, useMemo, useState } from "react";
import { Download, Eye, FileText, Search, Send, X } from "lucide-react";
import type { ResourceCategory, StudyResource } from "@/lib/types";
import { exams } from "@/data/exams";
import { resourceCategories } from "@/data/study-material";
import { siteConfig } from "@/data/site";
import { useUrlFilters } from "@/lib/use-url-filters";
import { cn, formatDateHi, normalize } from "@/lib/utils";
import { Icon } from "@/components/shared/icon";
import { EmptyState } from "@/components/shared/misc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Filters {
  q: string;
  category: ResourceCategory | "all";
}

const defaults: Filters = { q: "", category: "all" };

function parse(p: URLSearchParams): Filters {
  const category = p.get("category");
  return {
    q: p.get("q") ?? "",
    category: resourceCategories.some((c) => c.id === category) ? (category as ResourceCategory) : "all",
  };
}

function serialize(f: Filters) {
  return { q: f.q.trim() || undefined, category: f.category !== "all" ? f.category : undefined };
}

export function ResourceExplorer({ resources, syncUrl = false }: { resources: StudyResource[]; syncUrl?: boolean }) {
  return syncUrl ? <Synced resources={resources} /> : <Local resources={resources} />;
}

function Synced({ resources }: { resources: StudyResource[] }) {
  const [filters, update] = useUrlFilters(parse, serialize);
  return <View resources={resources} filters={filters} update={update} />;
}

function Local({ resources }: { resources: StudyResource[] }) {
  const [filters, setFilters] = useState(defaults);
  return <View resources={resources} filters={filters} update={(p) => setFilters((f) => ({ ...f, ...p }))} />;
}

function View({
  resources,
  filters,
  update,
}: {
  resources: StudyResource[];
  filters: Filters;
  update: (patch: Partial<Filters>) => void;
}) {
  const [active, setActive] = useState<StudyResource | null>(null);
  useLayoutEffect(() => () => setActive(null), []);

  const results = useMemo(() => {
    const q = normalize(filters.q);
    return resources.filter((r) => {
      if (filters.category !== "all" && r.category !== filters.category) return false;
      if (!q) return true;
      return normalize(`${r.title} ${r.description} ${r.contents.join(" ")}`).includes(q);
    });
  }, [resources, filters]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
      {/* Category index */}
      <nav aria-label="सामग्री की श्रेणियाँ" className="lg:sticky lg:top-28 lg:self-start">
        <p className="mb-3 hidden text-xs font-bold text-muted lg:block">श्रेणियाँ</p>
        <ul className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:grid lg:gap-1 lg:overflow-visible lg:px-0">
          <li className="shrink-0">
            <CategoryButton
              active={filters.category === "all"}
              onClick={() => update({ category: "all" })}
              label="सभी सामग्री"
              count={resources.length}
              icon="library"
            />
          </li>
          {resourceCategories.map((c) => (
            <li key={c.id} className="shrink-0">
              <CategoryButton
                active={filters.category === c.id}
                onClick={() => update({ category: c.id })}
                label={c.label}
                count={resources.filter((r) => r.category === c.id).length}
                icon={c.icon}
              />
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-[18px] -translate-y-1/2 text-faint" aria-hidden="true" />
          <Input
            type="search"
            value={filters.q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="नोट्स, PYQ, सिलेबस या विषय खोजें…"
            aria-label="अध्ययन सामग्री खोजें"
            className="pr-10 pl-10"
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

        <p className="mt-5 text-sm text-muted" aria-live="polite">
          <span className="font-bold text-navy-900">{results.length}</span> संसाधन मिले
        </p>

        {results.length > 0 ? (
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {results.map((r) => {
              const cat = resourceCategories.find((c) => c.id === r.category);
              return (
                <li key={r.id}>
                  <article className="flex h-full flex-col rounded-card border border-line bg-surface p-5 transition-[border-color,box-shadow] hover:border-navy-100 hover:shadow-soft">
                    <div className="flex items-start gap-4">
                      {/* document glyph */}
                      <span aria-hidden="true" className="relative grid h-14 w-11 shrink-0 place-items-center rounded-[6px] border border-line-strong bg-paper">
                        <span className="absolute top-0 right-0 size-3 rounded-bl-[4px] border-b border-l border-line-strong bg-surface" />
                        <FileText className="size-5 text-navy-700" />
                        <span className="absolute -bottom-1.5 rounded-[4px] bg-danger px-1 text-[0.5625rem] font-bold text-white">
                          {r.format}
                        </span>
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-saffron-700">{cat?.label}</p>
                        <h3 className="mt-1 font-hindi text-[1.0125rem] leading-[1.55] font-bold text-navy-900">{r.title}</h3>
                      </div>
                    </div>
                    <p className="mt-3 line-clamp-2 text-sm leading-[1.75] text-muted">{r.description}</p>
                    <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-faint">
                      <span>लगभग {r.pages} पृष्ठ</span>
                      <span>·</span>
                      <span>{r.language}</span>
                      <span>·</span>
                      <span>अपडेट: {formatDateHi(r.updated)}</span>
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                      <ul className="flex flex-wrap gap-1">
                        {r.exams.slice(0, 3).map((id) => (
                          <li key={id} className="rounded-full bg-paper px-2 py-0.5 text-[0.6875rem] font-semibold text-navy-800">
                            {exams.find((e) => e.id === id)?.shortName}
                          </li>
                        ))}
                      </ul>
                      <Button variant="outline" size="sm" onClick={() => setActive(r)}>
                        <Eye aria-hidden="true" />
                        विवरण
                      </Button>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="mt-4">
            <EmptyState
              title="कोई संसाधन नहीं मिला"
              description="दूसरा खोज शब्द आज़माएँ या सभी श्रेणियाँ देखें।"
              action={
                <Button variant="outline" onClick={() => update(defaults)}>
                  सभी सामग्री देखें
                </Button>
              }
            />
          </div>
        )}
      </div>

      <Dialog open={active !== null} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent>
          {active && (
            <>
              <DialogHeader>
                <p className="text-xs font-bold text-saffron-700">
                  {resourceCategories.find((c) => c.id === active.category)?.label} · {active.format} · लगभग{" "}
                  {active.pages} पृष्ठ
                </p>
                <DialogTitle>{active.title}</DialogTitle>
                <DialogDescription>{active.description}</DialogDescription>
              </DialogHeader>
              <p className="mt-5 text-sm font-bold text-navy-900">विषय-सूची</p>
              <ol className="mt-2 grid gap-1.5">
                {active.contents.map((c, i) => (
                  <li key={c} className="flex gap-3 text-[0.9375rem] text-ink">
                    <span className="w-5 shrink-0 text-right text-sm font-semibold text-faint tabular">{i + 1}.</span>
                    {c}
                  </li>
                ))}
              </ol>
              {!active.fileUrl && (
                <p className="mt-5 rounded-btn border border-dashed border-saffron-400/60 bg-saffron-50 px-3.5 py-2.5 text-sm leading-relaxed text-saffron-800">
                  इस PDF का डाउनलोड लिंक अभी उपलब्ध नहीं है। नई सामग्री जारी होते ही इसकी सूचना हमारे आधिकारिक
                  Telegram चैनल पर दी जाएगी।
                </p>
              )}
              <DialogFooter>
                <Button asChild variant="outline">
                  <a href={siteConfig.social.telegram} target="_blank" rel="noopener noreferrer">
                    <Send aria-hidden="true" />
                    Telegram पर अपडेट पाएँ
                  </a>
                </Button>
                {active.fileUrl ? (
                  <Button asChild>
                    <a href={active.fileUrl} download>
                      <Download aria-hidden="true" />
                      PDF डाउनलोड करें
                    </a>
                  </Button>
                ) : (
                  <Button disabled>
                    <Download aria-hidden="true" />
                    जल्द उपलब्ध
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function CategoryButton({
  active,
  onClick,
  label,
  count,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
  icon: Parameters<typeof Icon>[0]["name"];
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-full border px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors lg:rounded-btn lg:border-transparent lg:py-2.5",
        active
          ? "border-navy-900 bg-navy-900 text-white lg:border-navy-900"
          : "border-line-strong bg-surface text-navy-800 hover:bg-navy-50 lg:bg-transparent",
      )}
    >
      <Icon name={icon} className={cn("size-4 shrink-0", active ? "text-saffron-400" : "text-muted")} />
      <span className="flex-1 text-left">{label}</span>
      <span className={cn("text-xs tabular", active ? "text-white/60" : "text-faint")}>{count}</span>
    </button>
  );
}
