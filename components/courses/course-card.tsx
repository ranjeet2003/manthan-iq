import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, Languages, UserRound } from "lucide-react";
import type { CourseSummary as Course } from "@/lib/types";
import { getExam } from "@/data/exams";
import { getFaculty } from "@/data/faculty";
import { cn, discountPercent, formatDateHi, formatPrice } from "@/lib/utils";
import { Thumbnail } from "@/components/shared/thumbnail";
import { Badge } from "@/components/ui/badge";

export function ModeBadge({ mode, className }: { mode: Course["mode"]; className?: string }) {
  return mode === "live" ? (
    <Badge variant="live" size="sm" className={className}>
      <span className="relative flex size-1.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-danger opacity-60" />
        <span className="relative inline-flex size-1.5 rounded-full bg-danger" />
      </span>
      लाइव
    </Badge>
  ) : (
    <Badge variant="navy" size="sm" className={className}>
      रिकॉर्डेड
    </Badge>
  );
}

export function CourseCard({ course, className }: { course: Course; className?: string }) {
  const exam = getExam(course.exam);
  const lead = getFaculty(course.facultyIds)[0];
  const off = discountPercent(course.price, course.salePrice);
  const href = `/courses/${course.slug}`;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-navy-100 hover:shadow-lift",
        className,
      )}
    >
      <Thumbnail
        theme={course.thumbnail.theme}
        icon={course.thumbnail.icon}
        label={course.thumbnail.label}
        title={course.title}
        meta={course.mode === "live" ? "लाइव बैच" : "रिकॉर्डेड"}
      />

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-1.5">
          <ModeBadge mode={course.mode} />
          <Badge variant="outline" size="sm">
            {exam.shortName}
          </Badge>
          {course.badge && (
            <Badge variant="saffron" size="sm">
              {course.badge}
            </Badge>
          )}
        </div>

        <h3 className="mt-3 line-clamp-2 font-hindi text-[1.0625rem] leading-[1.55] font-bold text-navy-900">
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {course.title}
          </Link>
        </h3>

        {lead && (
          <p className="mt-2 flex items-center gap-1.5 text-[0.8125rem] text-muted">
            <UserRound className="size-3.5 shrink-0" aria-hidden="true" />
            {lead.name}
            {course.facultyIds.length > 1 && ` व ${course.facultyIds.length - 1} अन्य`}
            <span className="text-faint">(नमूना)</span>
          </p>
        )}

        <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-dashed border-line py-3 text-[0.8125rem]">
          <div className="flex flex-col gap-1">
            <dt className="flex items-center gap-1 text-faint">
              <Clock className="size-3.5" aria-hidden="true" />
              <span className="sr-only">अवधि</span>
            </dt>
            <dd className="font-semibold text-navy-800">{course.duration}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="flex items-center gap-1 text-faint">
              <Languages className="size-3.5" aria-hidden="true" />
              <span className="sr-only">भाषा</span>
            </dt>
            <dd className="font-semibold text-navy-800">{course.language}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="flex items-center gap-1 text-faint">
              <CalendarDays className="size-3.5" aria-hidden="true" />
              <span className="sr-only">शुरुआत</span>
            </dt>
            <dd className="font-semibold text-navy-800">{formatDateHi(course.startDate, false)}</dd>
          </div>
        </dl>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <p className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-navy-900 tabular">
                {formatPrice(course.salePrice)}
              </span>
              {off > 0 && (
                <span className="text-sm text-faint line-through tabular">
                  {formatPrice(course.price)}
                </span>
              )}
            </p>
            {off > 0 && (
              <p className="mt-0.5 text-xs font-bold text-success">{off}% की बचत</p>
            )}
          </div>
          <span aria-hidden="true" className="inline-flex items-center gap-1 rounded-btn border border-line-strong px-3 py-2 text-sm font-semibold text-navy-900 transition-colors group-hover:border-navy-900 group-hover:bg-navy-900 group-hover:text-white">
            विवरण देखें
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}
