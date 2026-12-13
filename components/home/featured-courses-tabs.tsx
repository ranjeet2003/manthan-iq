"use client";

import { useState } from "react";
import type { CourseSummary as Course, CourseMode } from "@/lib/types";
import { CourseCard } from "@/components/courses/course-card";
import { Chip } from "@/components/shared/misc";

const tabs: { id: "all" | CourseMode; label: string }[] = [
  { id: "all", label: "सभी" },
  { id: "live", label: "लाइव बैच" },
  { id: "recorded", label: "रिकॉर्डेड" },
];

export function FeaturedCoursesTabs({ courses }: { courses: Course[] }) {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("all");
  const visible = tab === "all" ? courses : courses.filter((c) => c.mode === tab);

  return (
    <div className="mt-8">
      <div role="group" aria-label="कोर्स प्रकार चुनें" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
        {tabs.map((t) => (
          <Chip key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
            <span className={tab === t.id ? "text-white/60" : "text-faint"}>
              {t.id === "all" ? courses.length : courses.filter((c) => c.mode === t.id).length}
            </span>
          </Chip>
        ))}
      </div>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {visible.map((course) => (
          <li key={course.slug}>
            <CourseCard course={course} />
          </li>
        ))}
      </ul>
    </div>
  );
}
