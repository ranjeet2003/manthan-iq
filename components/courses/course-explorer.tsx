"use client";

import { useId, useMemo, useState } from "react";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import type { CourseSummary, ExamId } from "@/lib/types";
import { exams, isExamId } from "@/data/exams";
import { priceRanges, type PriceRangeId } from "@/data/courses";
import { useUrlFilters } from "@/lib/use-url-filters";
import { cn, normalize } from "@/lib/utils";
import { CourseCard } from "./course-card";
import { EmptyState } from "@/components/shared/misc";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

type ModeFilter = "all" | "live" | "recorded";
type SortId = "popular" | "price-asc" | "price-desc" | "newest";

interface Filters {
  q: string;
  exam: ExamId | "all";
  mode: ModeFilter;
  price: PriceRangeId;
  sort: SortId;
}

const defaults: Filters = { q: "", exam: "all", mode: "all", price: "all", sort: "popular" };

const sortOptions: { id: SortId; label: string }[] = [
  { id: "popular", label: "लोकप्रियता के अनुसार" },
  { id: "price-asc", label: "कीमत: कम से अधिक" },
  { id: "price-desc", label: "कीमत: अधिक से कम" },
  { id: "newest", label: "नए बैच पहले" },
];

const modeOptions: { id: ModeFilter; label: string }[] = [
  { id: "all", label: "सभी प्रकार" },
  { id: "live", label: "लाइव बैच" },
  { id: "recorded", label: "रिकॉर्डेड" },
];

function parse(p: URLSearchParams): Filters {
  const exam = p.get("exam");
  const mode = p.get("type");
  const price = p.get("price");
  const sort = p.get("sort");
  return {
    q: p.get("q") ?? "",
    exam: isExamId(exam) ? exam : "all",
    mode: mode === "live" || mode === "recorded" ? mode : "all",
    price: priceRanges.some((r) => r.id === price) ? (price as PriceRangeId) : "all",
    sort: sortOptions.some((s) => s.id === sort) ? (sort as SortId) : "popular",
  };
}

function serialize(f: Filters) {
  return {
    q: f.q.trim() || undefined,
    exam: f.exam !== "all" ? f.exam : undefined,
    type: f.mode !== "all" ? f.mode : undefined,
    price: f.price !== "all" ? f.price : undefined,
    sort: f.sort !== "popular" ? f.sort : undefined,
  };
}

/**
 * `syncUrl` reads/writes the query string and must sit inside <Suspense>.
 * Without it the explorer is a plain stateful component — used as the
 * prerendered fallback so the static HTML contains the full course grid.
 */
export function CourseExplorer({ courses, syncUrl = false }: { courses: CourseSummary[]; syncUrl?: boolean }) {
  return syncUrl ? <SyncedExplorer courses={courses} /> : <LocalExplorer courses={courses} />;
}

function SyncedExplorer({ courses }: { courses: CourseSummary[] }) {
  const [filters, update] = useUrlFilters(parse, serialize);
  return <ExplorerView courses={courses} filters={filters} update={update} />;
}

function LocalExplorer({ courses }: { courses: CourseSummary[] }) {
  const [filters, setFilters] = useState(defaults);
  return (
    <ExplorerView
      courses={courses}
      filters={filters}
      update={(patch) => setFilters((f) => ({ ...f, ...patch }))}
    />
  );
}

function ExplorerView({
  courses,
  filters,
  update,
}: {
  courses: CourseSummary[];
  filters: Filters;
  update: (patch: Partial<Filters>) => void;
}) {
  const results = useMemo(() => {
    const q = normalize(filters.q);
    const range = priceRanges.find((r) => r.id === filters.price) ?? priceRanges[0];
    const list = courses.filter((c) => {
      if (filters.exam !== "all" && c.exam !== filters.exam) return false;
      if (filters.mode !== "all" && c.mode !== filters.mode) return false;
      if (c.salePrice < range.min || c.salePrice > range.max) return false;
      if (q) {
        const examName = exams.find((e) => e.id === c.exam)?.shortName ?? "";
        const haystack = normalize(`${c.title} ${c.tagline} ${examName} ${c.highlights.join(" ")}`);
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    const sorted = [...list];
    switch (filters.sort) {
      case "price-asc":
        sorted.sort((a, b) => a.salePrice - b.salePrice);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.salePrice - a.salePrice);
        break;
      case "newest":
        sorted.sort((a, b) => b.startDate.localeCompare(a.startDate));
        break;
      default:
        sorted.sort((a, b) => b.popularity - a.popularity);
    }
    return sorted;
  }, [courses, filters]);

  const activeCount =
    (filters.exam !== "all" ? 1 : 0) + (filters.mode !== "all" ? 1 : 0) + (filters.price !== "all" ? 1 : 0);
  const reset = () => update({ ...defaults, sort: filters.sort });

  const filterPanel = (
    <FilterPanel filters={filters} update={update} courses={courses} onReset={reset} activeCount={activeCount} />
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[264px_minmax(0,1fr)] lg:gap-10">
      <aside className="hidden lg:block" aria-label="कोर्स फ़िल्टर">
        <div className="sticky top-28 rounded-card border border-line bg-surface p-5">{filterPanel}</div>
      </aside>

      <div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-[18px] -translate-y-1/2 text-faint"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={filters.q}
              onChange={(e) => update({ q: e.target.value })}
              placeholder="कोर्स, परीक्षा या विषय खोजें…"
              aria-label="कोर्स खोजें"
              className="pr-10 pl-10"
            />
            {filters.q && (
              <button
                type="button"
                onClick={() => update({ q: "" })}
                className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-navy-50 hover:text-navy-900"
                aria-label="खोज साफ़ करें"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <div className="flex gap-3">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden">
                  <SlidersHorizontal aria-hidden="true" />
                  फ़िल्टर
                  {activeCount > 0 && (
                    <span className="grid size-5 place-items-center rounded-full bg-navy-900 text-[0.6875rem] text-white">
                      {activeCount}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent aria-describedby="course-filter-desc">
                <div className="flex h-16 shrink-0 items-center border-b border-line px-5">
                  <SheetTitle className="text-lg font-bold text-navy-900">फ़िल्टर</SheetTitle>
                  <SheetDescription id="course-filter-desc" className="sr-only">
                    परीक्षा, कोर्स प्रकार और कीमत के अनुसार कोर्स छाँटें
                  </SheetDescription>
                </div>
                <div className="flex-1 overflow-y-auto p-5">{filterPanel}</div>
              </SheetContent>
            </Sheet>
            <div className="min-w-0 flex-1 sm:w-56 sm:flex-none">
              <NativeSelect
                aria-label="क्रम बदलें"
                value={filters.sort}
                onChange={(e) => update({ sort: e.target.value as SortId })}
              >
                {sortOptions.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </NativeSelect>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted" aria-live="polite">
            <span className="font-bold text-navy-900">{results.length}</span> कोर्स मिले
            {filters.exam !== "all" && (
              <> · {exams.find((e) => e.id === filters.exam)?.shortName}</>
            )}
          </p>
          {(activeCount > 0 || filters.q) && (
            <button
              type="button"
              onClick={() => update({ ...defaults, sort: filters.sort })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline-offset-4 hover:underline"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              सभी फ़िल्टर हटाएँ
            </button>
          )}
        </div>

        {results.length > 0 ? (
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((course) => (
              <li key={course.slug}>
                <CourseCard course={course} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-5">
            <EmptyState
              title="कोई कोर्स नहीं मिला"
              description="खोज शब्द बदलकर या फ़िल्टर हटाकर दोबारा देखें।"
              action={
                <Button variant="outline" onClick={() => update({ ...defaults, sort: filters.sort })}>
                  फ़िल्टर हटाएँ
                </Button>
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}

function FilterPanel({
  filters,
  update,
  courses,
  onReset,
  activeCount,
}: {
  filters: Filters;
  update: (patch: Partial<Filters>) => void;
  courses: CourseSummary[];
  onReset: () => void;
  activeCount: number;
}) {
  // Unique radio group names: sidebar and mobile sheet may both be mounted.
  const uid = useId();
  return (
    <div className="grid gap-7">
      <div className="flex items-center justify-between">
        <p className="font-bold text-navy-900">फ़िल्टर</p>
        {activeCount > 0 && (
          <button type="button" onClick={onReset} className="text-sm font-semibold text-saffron-700 hover:underline">
            रीसेट
          </button>
        )}
      </div>

      <fieldset>
        <legend className="mb-3 text-xs font-bold text-muted">परीक्षा</legend>
        <div className="grid gap-1">
          <RadioRow
            name={`${uid}-exam`}
            checked={filters.exam === "all"}
            onChange={() => update({ exam: "all" })}
            label="सभी परीक्षाएँ"
            count={courses.length}
          />
          {exams.map((exam) => (
            <RadioRow
              key={exam.id}
              name={`${uid}-exam`}
              checked={filters.exam === exam.id}
              onChange={() => update({ exam: exam.id })}
              label={exam.shortName}
              count={courses.filter((c) => c.exam === exam.id).length}
            />
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xs font-bold text-muted">कोर्स का प्रकार</legend>
        <div className="grid grid-cols-3 gap-1 rounded-btn bg-paper p-1">
          {modeOptions.map((m) => (
            <label
              key={m.id}
              className={cn(
                "cursor-pointer rounded-[8px] px-2 py-2 text-center text-[0.8125rem] font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-saffron-500",
                filters.mode === m.id ? "bg-surface text-navy-900 shadow-soft" : "text-muted hover:text-navy-900",
              )}
            >
              <input
                type="radio"
                name={`${uid}-mode`}
                className="sr-only"
                checked={filters.mode === m.id}
                onChange={() => update({ mode: m.id })}
              />
              {m.id === "all" ? "सभी" : m.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xs font-bold text-muted">कीमत</legend>
        <div className="grid gap-1">
          {priceRanges.map((r) => (
            <RadioRow
              key={r.id}
              name={`${uid}-price`}
              checked={filters.price === r.id}
              onChange={() => update({ price: r.id })}
              label={r.label}
            />
          ))}
        </div>
      </fieldset>
    </div>
  );
}

function RadioRow({
  name,
  checked,
  onChange,
  label,
  count,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  label: string;
  count?: number;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-[8px] px-2.5 py-2 text-[0.9375rem] transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-saffron-500",
        checked ? "bg-navy-50 font-semibold text-navy-900" : "text-ink hover:bg-paper",
      )}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span
        aria-hidden="true"
        className={cn(
          "grid size-[18px] shrink-0 place-items-center rounded-full border-2 transition-colors",
          checked ? "border-navy-900" : "border-line-strong",
        )}
      >
        {checked && <span className="size-2 rounded-full bg-navy-900" />}
      </span>
      <span className="flex-1">{label}</span>
      {count !== undefined && <span className="text-xs text-faint tabular">{count}</span>}
    </label>
  );
}
