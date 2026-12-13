"use client";

import { useMemo, useState } from "react";
import type { ExamId, TestSeries, TestSeriesType } from "@/lib/types";
import { exams, isExamId } from "@/data/exams";
import { testSeriesTypes } from "@/data/test-series";
import { useUrlFilters } from "@/lib/use-url-filters";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/shared/icon";
import { Chip, EmptyState } from "@/components/shared/misc";
import { Button } from "@/components/ui/button";
import { TestSeriesCard } from "./test-series-card";

interface Filters {
  type: TestSeriesType | "all";
  exam: ExamId | "all";
}

const defaults: Filters = { type: "all", exam: "all" };

function parse(p: URLSearchParams): Filters {
  const type = p.get("type");
  const exam = p.get("exam");
  return {
    type: testSeriesTypes.some((t) => t.id === type) ? (type as TestSeriesType) : "all",
    exam: isExamId(exam) ? exam : "all",
  };
}

function serialize(f: Filters) {
  return {
    type: f.type !== "all" ? f.type : undefined,
    exam: f.exam !== "all" ? f.exam : undefined,
  };
}

export function TestSeriesExplorer({ series, syncUrl = false }: { series: TestSeries[]; syncUrl?: boolean }) {
  return syncUrl ? <Synced series={series} /> : <Local series={series} />;
}

function Synced({ series }: { series: TestSeries[] }) {
  const [filters, update] = useUrlFilters(parse, serialize);
  return <View series={series} filters={filters} update={update} />;
}

function Local({ series }: { series: TestSeries[] }) {
  const [filters, setFilters] = useState(defaults);
  return <View series={series} filters={filters} update={(p) => setFilters((f) => ({ ...f, ...p }))} />;
}

function View({
  series,
  filters,
  update,
}: {
  series: TestSeries[];
  filters: Filters;
  update: (patch: Partial<Filters>) => void;
}) {
  const examsWithSeries = exams.filter((e) => series.some((s) => s.exam === e.id));
  const results = useMemo(
    () =>
      series.filter(
        (s) => (filters.type === "all" || s.type === filters.type) && (filters.exam === "all" || s.exam === filters.exam),
      ),
    [series, filters],
  );

  return (
    <div>
      {/* Type selector */}
      <div role="group" aria-label="टेस्ट सीरीज़ का प्रकार" className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <TypeButton
          active={filters.type === "all"}
          onClick={() => update({ type: "all" })}
          title="सभी टेस्ट सीरीज़"
          detail={`${series.length} सीरीज़ उपलब्ध`}
          icon="layers"
        />
        {testSeriesTypes.map((t) => (
          <TypeButton
            key={t.id}
            active={filters.type === t.id}
            onClick={() => update({ type: t.id })}
            title={t.label}
            detail={`${series.filter((s) => s.type === t.id).length} सीरीज़`}
            icon={t.icon}
          />
        ))}
      </div>

      {/* Exam chips */}
      <div className="mt-6 flex items-center gap-3">
        <span className="hidden shrink-0 text-sm font-semibold text-muted sm:block">परीक्षा:</span>
        <div role="group" aria-label="परीक्षा के अनुसार फ़िल्टर" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1">
          <Chip active={filters.exam === "all"} onClick={() => update({ exam: "all" })}>
            सभी
          </Chip>
          {examsWithSeries.map((e) => (
            <Chip key={e.id} active={filters.exam === e.id} onClick={() => update({ exam: e.id })}>
              {e.shortName}
            </Chip>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        <span className="font-bold text-navy-900">{results.length}</span> टेस्ट सीरीज़ मिलीं
      </p>

      {results.length > 0 ? (
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((s) => (
            <li key={s.slug}>
              <TestSeriesCard series={s} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5">
          <EmptyState
            title="इस संयोजन में कोई टेस्ट सीरीज़ नहीं"
            description="कृपया दूसरी परीक्षा या प्रकार चुनें।"
            action={
              <Button variant="outline" onClick={() => update(defaults)}>
                सभी दिखाएँ
              </Button>
            }
          />
        </div>
      )}
    </div>
  );
}

function TypeButton({
  active,
  onClick,
  title,
  detail,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  detail: string;
  icon: Parameters<typeof Icon>[0]["name"];
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "flex flex-col items-start gap-3 rounded-card border p-4 text-left transition-colors",
        active
          ? "border-navy-900 bg-navy-900 text-white"
          : "border-line bg-surface text-navy-900 hover:border-navy-200",
      )}
    >
      <span
        className={cn(
          "grid size-9 place-items-center rounded-[9px]",
          active ? "bg-white/10 text-saffron-400" : "bg-navy-50 text-navy-800",
        )}
      >
        <Icon name={icon} className="size-[18px]" />
      </span>
      <span>
        <span className="block text-[0.9375rem] leading-snug font-bold">{title}</span>
        <span className={cn("mt-0.5 block text-xs", active ? "text-white/65" : "text-muted")}>{detail}</span>
      </span>
    </button>
  );
}
