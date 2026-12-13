import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, CalendarDays, Clock, Languages } from "lucide-react";
import { courses, getFeaturedCourses, toCourseSummary } from "@/data/courses";
import { getExam } from "@/data/exams";
import { buildMetadata } from "@/lib/seo";
import { discountPercent, formatDateHi, formatPrice } from "@/lib/utils";
import { PageHero } from "@/components/shared/page-hero";
import { Thumbnail } from "@/components/shared/thumbnail";
import { CtaBand } from "@/components/shared/cta-band";
import { CourseExplorer } from "@/components/courses/course-explorer";
import { ModeBadge } from "@/components/courses/course-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = buildMetadata({
  title: "सभी कोर्स — UPPCS, RO/ARO, PET, BEO, TGT/PGT, Super TET",
  description:
    "Manthan IQ के सभी लाइव और रिकॉर्डेड कोर्स देखें। परीक्षा, कोर्स प्रकार और कीमत के अनुसार फ़िल्टर करें और अपनी तैयारी के लिए सही कोर्स चुनें।",
  path: "/courses",
});

export default function CoursesPage() {
  const summaries = courses.map(toCourseSummary);
  const spotlight = getFeaturedCourses(1)[0];
  const exam = getExam(spotlight.exam);
  const off = discountPercent(spotlight.price, spotlight.salePrice);
  const liveCount = courses.filter((c) => c.mode === "live").length;

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "कोर्स" }]}
        eyebrow="कोर्स कैटलॉग"
        title="अपनी परीक्षा के लिए सही कोर्स चुनें"
        description="लाइव बैच, रिकॉर्डेड कोर्स और रिवीज़न प्रोग्राम — सभी हिंदी माध्यम में, परीक्षा के नवीनतम पैटर्न के अनुरूप।"
        aside={
          <dl className="grid grid-cols-3 divide-x divide-line rounded-card border border-line bg-surface text-center">
            {[
              { label: "कुल कोर्स", value: courses.length },
              { label: "लाइव बैच", value: liveCount },
              { label: "रिकॉर्डेड", value: courses.length - liveCount },
            ].map((s) => (
              <div key={s.label} className="px-5 py-4">
                <dd className="text-2xl font-extrabold text-navy-900 tabular">{s.value}</dd>
                <dt className="mt-0.5 text-xs font-semibold whitespace-nowrap text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        }
      />

      {/* Featured course banner */}
      <section className="container-page pt-10" aria-label="विशेष कोर्स">
        <article className="group relative grid overflow-hidden rounded-panel border border-line bg-surface md:grid-cols-[1fr_1.1fr]">
          <Thumbnail
            size="lg"
            theme={spotlight.thumbnail.theme}
            icon={spotlight.thumbnail.icon}
            label={spotlight.thumbnail.label}
            title={spotlight.title}
            meta="विशेष बैच"
            className="md:aspect-auto md:h-full"
          />
          <div className="flex flex-col p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="saffron">विशेष कोर्स</Badge>
              <ModeBadge mode={spotlight.mode} />
              <Badge variant="outline">{exam.shortName}</Badge>
            </div>
            <h2 className="mt-4 font-display text-[1.6rem] leading-[1.4] font-bold text-navy-900">
              <Link href={`/courses/${spotlight.slug}`} className="after:absolute after:inset-0">
                {spotlight.title}
              </Link>
            </h2>
            <p className="mt-2.5 leading-[1.8] text-muted">{spotlight.tagline}</p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-800">
              <li className="flex items-center gap-1.5">
                <Clock className="size-4 text-faint" aria-hidden="true" />
                {spotlight.duration}
              </li>
              <li className="flex items-center gap-1.5">
                <Languages className="size-4 text-faint" aria-hidden="true" />
                {spotlight.language}
              </li>
              <li className="flex items-center gap-1.5">
                <CalendarDays className="size-4 text-faint" aria-hidden="true" />
                शुरुआत {formatDateHi(spotlight.startDate)}
              </li>
            </ul>
            <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-7">
              <p className="flex items-baseline gap-2.5">
                <span className="text-[1.75rem] font-extrabold text-navy-900 tabular">
                  {formatPrice(spotlight.salePrice)}
                </span>
                <span className="text-faint line-through tabular">{formatPrice(spotlight.price)}</span>
                <span className="text-sm font-bold text-success">{off}% की बचत</span>
              </p>
              <Button asChild className="relative z-10">
                <Link href={`/courses/${spotlight.slug}`}>
                  विवरण व नामांकन
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </article>
      </section>

      <section className="container-page py-12 md:py-16" aria-label="कोर्स सूची">
        <Suspense fallback={<CourseExplorer courses={summaries} />}>
          <CourseExplorer courses={summaries} syncUrl />
        </Suspense>
        <p className="mt-8 text-xs text-faint">
          नोट: कोर्स शुल्क, बैच तिथियाँ और शिक्षकों के नाम नमूना हैं। वास्तविक विवरण नामांकन के समय छात्र
          पोर्टल या ऐप पर देखें।
        </p>
      </section>

      <CtaBand
        title="कौन-सा कोर्स आपके लिए सही है?"
        description="अपनी तैयारी का स्तर और उपलब्ध समय बताइए — हमारी टीम आपको उपयुक्त कोर्स चुनने में मदद करेगी।"
      />
    </>
  );
}
