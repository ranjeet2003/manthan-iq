"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CourseMode, CourseSummary } from "@/lib/types";
import { getExam } from "@/data/exams";
import { getFaculty } from "@/data/faculty";
import { cn, discountPercent, formatDateHi, formatPrice } from "@/lib/utils";

const filters: { id: "all" | CourseMode; label: string }[] = [
  { id: "all", label: "सभी" },
  { id: "live", label: "लाइव बैच" },
  { id: "recorded", label: "रिकॉर्डेड" },
];

/** Featured courses drawn as exam admit cards, with a tear-off price stub. */
export function CourseTickets({ courses }: { courses: CourseSummary[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = courses.filter((c) => filter === "all" || c.mode === filter);

  return (
    <>
      <div role="group" aria-label="कोर्स प्रकार चुनें" className="mt-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className="optical min-h-11 rounded-full bg-white px-5 text-base leading-none font-bold text-sea-900 transition-colors hover:bg-sea-100 aria-pressed:bg-sea-900 aria-pressed:text-white"
          >
            {f.label} <span className="font-medium opacity-70">{courses.filter((c) => f.id === "all" || c.mode === f.id).length}</span>
          </button>
        ))}
      </div>

      <ul className="swipe-row mt-5 md:mt-7 md:grid-cols-2 md:gap-6 xl:grid-cols-3" aria-live="polite">
        {visible.map((c) => (
          <li key={c.slug}>
            <Ticket course={c} />
          </li>
        ))}
      </ul>
    </>
  );
}

function Ticket({ course: c }: { course: CourseSummary }) {
  const teacher = getFaculty(c.facultyIds)[0];
  const off = discountPercent(c.price, c.salePrice);
  const live = c.mode === "live";
  const others = c.facultyIds.length - 1;
  const details = [
    { label: "शुरुआत", value: formatDateHi(c.startDate, false) },
    { label: "अवधि", value: c.duration },
    { label: "भाषा", value: c.language },
  ];

  return (
    <article className="group relative flex h-full flex-col rounded-3xl bg-white shadow-[0_2px_4px_rgb(4_38_43/0.05),0_18px_40px_-22px_rgb(4_38_43/0.35)] transition-transform duration-300 hover:-translate-y-1.5 motion-reduce:transition-none">
      <div
        className={cn(
          "flex min-h-[5.25rem] items-center justify-between gap-3 rounded-t-3xl px-6 py-3 text-white",
          live ? "bg-coral-600" : "bg-sea-700",
        )}
      >
        <span className="text-[1.75rem] leading-tight font-extrabold">{getExam(c.exam).shortName}</span>
        <span className="text-right text-[0.9375rem] leading-tight font-semibold">
          {live ? "लाइव बैच" : "रिकॉर्डेड"}
          {c.badge && <span className="block font-medium">{c.badge}</span>}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-6 pt-5 pb-6">
        <h3 className="text-[1.375rem] leading-[1.35] font-bold text-sea-900">
          <Link href={`/courses/${c.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">
            {c.title}
          </Link>
        </h3>
        <p className="mt-2 text-base leading-[1.6] text-muted">{c.tagline}</p>
        <dl className="mt-auto grid grid-cols-3 gap-3 pt-6">
          {details.map((d) => (
            <div key={d.label}>
              <dt className="text-sm leading-tight text-muted">{d.label}</dt>
              <dd className="mt-1 text-[1.0625rem] leading-tight font-bold text-sea-900">{d.value}</dd>
            </div>
          ))}
        </dl>
        {teacher && (
          <p className="mt-4 text-[0.9375rem] leading-[1.5] text-muted">
            शिक्षक: {teacher.name}
            {others > 0 && ` व ${others} अन्य`} (नमूना)
          </p>
        )}
      </div>

      {/* tear line */}
      <div aria-hidden="true" className="relative mx-5 border-t-2 border-dashed border-sea-200">
        <span className="absolute top-1/2 -left-8 size-6 -translate-y-1/2 rounded-full bg-sea-50" />
        <span className="absolute top-1/2 -right-8 size-6 -translate-y-1/2 rounded-full bg-sea-50" />
      </div>

      <div className="flex items-center justify-between gap-4 px-6 py-5">
        <p className="leading-tight">
          <span className="text-[1.75rem] font-extrabold text-sea-900">{formatPrice(c.salePrice)}</span>
          {off > 0 && (
            <span className="mt-1 block text-[0.9375rem] text-muted">
              <s>{formatPrice(c.price)}</s> <span className="font-bold text-success">{off}% की बचत</span>
            </span>
          )}
        </p>
        <span
          aria-hidden="true"
          className="grid size-12 shrink-0 place-items-center rounded-full bg-sea-50 text-sea-700 transition-colors group-hover:bg-sea-700 group-hover:text-white"
        >
          <ArrowRight className="size-5" />
        </span>
      </div>
    </article>
  );
}
