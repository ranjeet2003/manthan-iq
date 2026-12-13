"use client";

import { useLayoutEffect, useState } from "react";
import { CalendarDays, CircleCheck, Clock, FileQuestion, ListChecks } from "lucide-react";
import type { TestSeries } from "@/lib/types";
import { getExam } from "@/data/exams";
import { getTestSeriesTypeLabel } from "@/data/test-series";
import { discountPercent, formatDateHi, formatPrice } from "@/lib/utils";
import { themeColors } from "@/components/shared/thumbnail";
import { EnrollButton } from "@/components/courses/enroll-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function TestSeriesCard({ series }: { series: TestSeries }) {
  const [open, setOpen] = useState(false);
  useLayoutEffect(() => () => setOpen(false), []);

  const exam = getExam(series.exam);
  const off = discountPercent(series.price, series.salePrice);
  const color = themeColors[series.theme].bg;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-[box-shadow,border-color] duration-300 hover:border-navy-100 hover:shadow-lift">
      <div className="relative overflow-hidden px-5 pt-5 pb-4 text-white" style={{ backgroundColor: color }}>
        <svg aria-hidden="true" className="absolute -right-6 -bottom-10 h-36 w-auto opacity-15" viewBox="0 0 200 200" fill="none">
          {[90, 70, 50].map((r) => (
            <path key={r} d={`M${100 - r} 200V100a${r} ${r} 0 0 1 ${r * 2} 0V200`} stroke="white" strokeWidth="2" />
          ))}
        </svg>
        <div className="relative flex items-center justify-between gap-2">
          <Badge variant="glass" size="sm">
            {getTestSeriesTypeLabel(series.type)}
          </Badge>
          <span className="text-xs font-bold text-white/80">{exam.shortName}</span>
        </div>
        <p className="relative mt-5 flex items-baseline gap-1.5">
          <span className="text-[2.1rem] leading-none font-extrabold tabular">{series.testsCount}</span>
          <span className="text-sm font-semibold text-white/75">टेस्ट</span>
        </p>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-hindi text-[1.0625rem] leading-[1.55] font-bold text-navy-900">{series.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-[1.75] text-muted">{series.description}</p>

        <dl className="mt-4 grid gap-2 text-[0.8125rem]">
          <div className="flex items-start gap-2">
            <dt className="mt-0.5 text-faint">
              <FileQuestion className="size-4" aria-hidden="true" />
              <span className="sr-only">प्रश्न</span>
            </dt>
            <dd className="text-navy-800">{series.questionsPerTest}</dd>
          </div>
          <div className="flex items-start gap-2">
            <dt className="mt-0.5 text-faint">
              <Clock className="size-4" aria-hidden="true" />
              <span className="sr-only">समय</span>
            </dt>
            <dd className="text-navy-800">{series.durationPerTest} प्रति टेस्ट · {series.mode}</dd>
          </div>
          <div className="flex items-start gap-2">
            <dt className="mt-0.5 text-faint">
              <CalendarDays className="size-4" aria-hidden="true" />
              <span className="sr-only">शुरुआत</span>
            </dt>
            <dd className="text-navy-800">
              शुरुआत {formatDateHi(series.startDate)} · वैधता: {series.validity}
            </dd>
          </div>
        </dl>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {series.features.slice(0, 3).map((f) => (
            <li key={f} className="rounded-full bg-paper px-2.5 py-1 text-xs font-medium text-navy-800">
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <div className="flex items-baseline gap-2 border-t border-dashed border-line pt-4">
            <span className="text-xl font-extrabold text-navy-900 tabular">{formatPrice(series.salePrice)}</span>
            {off > 0 && (
              <>
                <span className="text-sm text-faint line-through tabular">{formatPrice(series.price)}</span>
                <span className="text-xs font-bold text-success">{off}% छूट</span>
              </>
            )}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
              <ListChecks aria-hidden="true" />
              शेड्यूल देखें
            </Button>
            <EnrollButton
              size="sm"
              courseSlug={series.slug}
              courseTitle={series.title}
              salePrice={series.salePrice}
              label="नामांकन करें"
              kind="test-series"
            />
          </div>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <p className="text-xs font-bold text-saffron-700">
              {exam.shortName} · {getTestSeriesTypeLabel(series.type)}
            </p>
            <DialogTitle>{series.title}</DialogTitle>
            <DialogDescription>
              प्रारंभिक टेस्ट का नमूना शेड्यूल। पूरा शेड्यूल नामांकन के बाद छात्र पोर्टल पर उपलब्ध होगा।
            </DialogDescription>
          </DialogHeader>
          <ol className="mt-5 divide-y divide-line overflow-hidden rounded-card border border-line">
            {series.schedule.map((t) => (
              <li key={t.title} className="flex items-start justify-between gap-4 bg-surface px-4 py-3">
                <div>
                  <p className="text-[0.9375rem] font-semibold text-navy-900">{t.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{t.syllabus}</p>
                </div>
                <span className="shrink-0 rounded-full bg-paper px-2.5 py-1 text-xs font-semibold text-navy-800">
                  {formatDateHi(t.date, false)}
                </span>
              </li>
            ))}
          </ol>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {series.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-ink">
                <CircleCheck className="size-4 shrink-0 text-success" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </DialogContent>
      </Dialog>
    </article>
  );
}
