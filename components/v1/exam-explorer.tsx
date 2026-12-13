"use client";

import Link from "next/link";
import { Tabs } from "radix-ui";
import { ArrowRight } from "lucide-react";
import type { CourseMode, Exam } from "@/lib/types";
import { Icon } from "@/components/shared/icon";
import { btn } from "./ui";

export interface ExamWithCourses extends Exam {
  courses: { slug: string; title: string; mode: CourseMode }[];
}

/** Pick an exam on the left; its stages, syllabus focus and courses show on the right. */
export function ExamExplorer({ exams }: { exams: ExamWithCourses[] }) {
  return (
    <Tabs.Root
      defaultValue={exams[0].id}
      orientation="vertical"
      className="mt-10 grid min-w-0 gap-5 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]"
    >
      <Tabs.List
        aria-label="परीक्षा चुनें"
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 lg:mx-0 lg:grid lg:content-start lg:gap-1.5 lg:p-0"
      >
        {exams.map((exam) => (
          <Tabs.Trigger
            key={exam.id}
            value={exam.id}
            className="optical group flex min-h-12 shrink-0 items-center gap-3 rounded-full border border-line bg-white px-5 text-left text-lg leading-tight font-bold whitespace-nowrap transition-colors hover:bg-sea-50 data-[state=active]:border-sea-700 data-[state=active]:bg-sea-700 data-[state=active]:text-white lg:min-h-15 lg:rounded-2xl"
          >
            <Icon
              name={exam.icon}
              className="hidden size-6 shrink-0 text-sea-600 group-data-[state=active]:text-sea-200 lg:block"
            />
            {exam.shortName}
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {exams.map((exam) => (
        <Tabs.Content
          key={exam.id}
          value={exam.id}
          className="relative isolate flex min-w-0 flex-col overflow-hidden rounded-[28px] bg-sea-50 p-6 sm:p-10 lg:min-h-[540px]"
        >
          <span
            aria-hidden="true"
            className="absolute -top-28 -right-28 -z-10 size-[380px] rounded-full bg-sea-100 shadow-[inset_0_0_0_64px_var(--color-sea-50),inset_0_0_0_112px_var(--color-sea-100)]"
          />
          <h3 className="text-[2.5rem] leading-[1.1] font-extrabold text-sea-900 sm:text-[4rem]">{exam.shortName}</h3>
          <p className="mt-2 text-lg leading-[1.5] font-semibold text-sea-700 sm:text-xl">{exam.name}</p>
          <p className="mt-4 max-w-2xl text-lg leading-[1.65] text-muted">{exam.description}</p>

          <ol className="mt-8 flex flex-col gap-y-3 sm:flex-row sm:flex-wrap">
            {exam.stages.map((stage, i) => (
              <li key={stage} className="flex items-center text-base leading-tight font-bold text-sea-900">
                <span className="mr-2.5 size-3.5 shrink-0 rounded-full bg-coral-600" />
                {stage}
                {i < exam.stages.length - 1 && (
                  <span aria-hidden="true" className="mx-4 hidden h-0.5 w-10 bg-sea-200 sm:block" />
                )}
              </li>
            ))}
          </ol>

          <ul className="mt-8 grid gap-2.5">
            {exam.courses.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/courses/${c.slug}`}
                  className="group flex min-h-14 items-center justify-between gap-4 rounded-2xl bg-white px-5 py-3 text-base leading-[1.45] font-semibold transition-colors hover:bg-sea-700 hover:text-white"
                >
                  <span>
                    {c.title}
                    <span className="ml-2 text-sm font-medium whitespace-nowrap text-muted group-hover:text-sea-100">
                      {c.mode === "live" ? "लाइव बैच" : "रिकॉर्डेड"}
                    </span>
                  </span>
                  <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.9375rem] leading-[1.5] text-muted">{exam.conductingBody}</p>
            <Link href={`/courses?exam=${exam.id}`} className={btn.sea}>
              {exam.courses.length} कोर्स देखें
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
