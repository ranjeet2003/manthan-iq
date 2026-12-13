import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CalendarDays,
  Check,
  CircleCheck,
  Clock,
  Hourglass,
  Languages,
  MessageCircle,
  MonitorPlay,
  PlayCircle,
  Timer,
} from "lucide-react";
import {
  courses,
  getCourseBySlug,
  getRelatedCourses,
  getTotalLessons,
  toCourseSummary,
} from "@/data/courses";
import { getExam } from "@/data/exams";
import { getFaculty } from "@/data/faculty";
import { siteConfig } from "@/data/site";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { discountPercent, formatDateHi, formatPrice } from "@/lib/utils";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Thumbnail } from "@/components/shared/thumbnail";
import { Icon } from "@/components/shared/icon";
import { JsonLd } from "@/components/shared/json-ld";
import { FaqList } from "@/components/shared/faq-list";
import { ShareButton } from "@/components/shared/share-button";
import { CourseCard, ModeBadge } from "@/components/courses/course-card";
import { EnrollButton } from "@/components/courses/enroll-button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "कोर्स नहीं मिला" };
  const exam = getExam(course.exam);
  return buildMetadata({
    title: course.title,
    description: `${course.tagline} ${exam.shortName} · ${course.mode === "live" ? "लाइव" : "रिकॉर्डेड"} · ${course.duration} · ${course.language} माध्यम।`,
    path: `/courses/${course.slug}`,
    keywords: [exam.shortName, ...course.highlights, "Manthan IQ"],
  });
}

const sectionLinks = [
  { id: "overview", label: "अवलोकन" },
  { id: "outcomes", label: "क्या सीखेंगे" },
  { id: "curriculum", label: "पाठ्यक्रम" },
  { id: "faculty", label: "फ़ैकल्टी" },
  { id: "features", label: "सुविधाएँ" },
  { id: "faq", label: "प्रश्नोत्तर" },
];

export default async function CourseDetailPage({ params }: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const exam = getExam(course.exam);
  const team = getFaculty(course.facultyIds);
  const related = getRelatedCourses(course).map(toCourseSummary);
  const totalLessons = getTotalLessons(course);
  const off = discountPercent(course.price, course.salePrice);

  const facts = [
    { icon: Clock, label: "अवधि", value: course.duration },
    { icon: Hourglass, label: "वैधता", value: course.validity },
    { icon: CalendarDays, label: "शुरुआत", value: formatDateHi(course.startDate) },
    { icon: Languages, label: "भाषा", value: course.language },
    { icon: MonitorPlay, label: "माध्यम", value: course.mode === "live" ? "लाइव + रिकॉर्डिंग" : "रिकॉर्डेड" },
    { icon: Timer, label: "समय-सारिणी", value: course.schedule },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: course.title,
          description: course.tagline,
          url: absoluteUrl(`/courses/${course.slug}`),
          inLanguage: "hi",
          educationalLevel: exam.shortName,
          provider: { "@type": "EducationalOrganization", name: siteConfig.name, sameAs: absoluteUrl("/") },
          offers: {
            "@type": "Offer",
            price: course.salePrice,
            priceCurrency: "INR",
            category: "Paid",
            url: absoluteUrl(`/courses/${course.slug}`),
          },
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "Online",
            startDate: course.startDate,
            inLanguage: "hi",
          },
        }}
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-900 text-white">
        <svg
          aria-hidden="true"
          className="absolute -right-24 -bottom-48 -z-10 h-[520px] w-auto text-white/[0.05]"
          viewBox="0 0 200 200"
          fill="none"
        >
          {[96, 78, 60, 42].map((r) => (
            <path key={r} d={`M${100 - r} 200V100a${r} ${r} 0 0 1 ${r * 2} 0V200`} stroke="currentColor" strokeWidth="1.2" />
          ))}
        </svg>
        <div className="container-page grid gap-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
          <div>
            <Breadcrumbs
              tone="light"
              items={[{ label: "कोर्स", href: "/courses" }, { label: exam.shortName, href: `/courses?exam=${exam.id}` }, { label: course.title }]}
            />
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <ModeBadge mode={course.mode} />
              <Badge variant="glass" size="sm">
                {exam.shortName}
              </Badge>
              {course.badge && (
                <Badge variant="saffron" size="sm">
                  {course.badge}
                </Badge>
              )}
            </div>
            <h1 className="mt-4 font-display text-[1.9rem] leading-[1.35] font-bold text-white sm:text-[2.5rem]">
              {course.title}
            </h1>
            <p className="mt-4 max-w-2xl text-[1.0625rem] leading-[1.85] text-white/75">{course.tagline}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {course.highlights.map((h) => (
                <li
                  key={h}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/85"
                >
                  <CircleCheck className="size-4 text-saffron-400" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {team.slice(0, 3).map((f) => (
                    <span
                      key={f.id}
                      aria-hidden="true"
                      className="grid size-9 place-items-center rounded-full border-2 border-navy-900 bg-saffron-500 font-hindi text-xs font-bold text-navy-950"
                    >
                      {f.name[0]}
                    </span>
                  ))}
                </div>
                <span className="text-white/70">
                  {team.map((f) => f.name).join(", ")} <span className="text-white/45">(नमूना फ़ैकल्टी)</span>
                </span>
              </div>
              <span className="flex items-center gap-1.5 text-white/70">
                <PlayCircle className="size-4" aria-hidden="true" />
                {course.curriculum.length} मॉड्यूल · {totalLessons} कक्षाएँ
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page grid gap-10 pb-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
        {/* Main column */}
        <div className="min-w-0 pt-6 lg:pt-10">
          <nav
            aria-label="कोर्स अनुभाग"
            className="no-scrollbar sticky top-header z-20 -mx-5 overflow-x-auto border-b border-line bg-paper/95 px-5 backdrop-blur sm:mx-0 sm:px-0"
          >
            <ul className="flex gap-6 text-sm font-semibold whitespace-nowrap">
              {sectionLinks.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="inline-flex h-12 items-center border-b-2 border-transparent text-muted transition-colors hover:border-saffron-500 hover:text-navy-900"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <section id="overview" className="scroll-mt-36 pt-10">
            <h2 className="font-display text-2xl font-bold text-navy-900">कोर्स अवलोकन</h2>
            <div className="mt-4 grid gap-4 text-[1.0625rem] leading-[1.9] text-[#3a4552]">
              {course.overview.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3">
              {facts.map(({ icon: FactIcon, label, value }) => (
                <div key={label} className="bg-surface p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-muted">
                    <FactIcon className="size-3.5" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="mt-1.5 text-[0.9375rem] font-semibold text-navy-900">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="outcomes" className="scroll-mt-36 pt-10">
            <h2 className="font-display text-2xl font-bold text-navy-900">आप क्या सीखेंगे</h2>
            <ul className="mt-5 grid gap-3 rounded-card border border-line bg-surface p-6 sm:grid-cols-2">
              {course.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-[0.9375rem] leading-[1.75] text-ink">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-success-soft text-success">
                    <Check className="size-3.5" aria-hidden="true" strokeWidth={3} />
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </section>

          <section id="curriculum" className="scroll-mt-36 pt-10">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-navy-900">कोर्स पाठ्यक्रम</h2>
              <p className="text-sm text-muted">
                {course.curriculum.length} मॉड्यूल · {totalLessons} कक्षाएँ
              </p>
            </div>
            <Accordion
              type="multiple"
              defaultValue={["module-0"]}
              className="mt-5 overflow-hidden rounded-card border border-line bg-surface"
            >
              {course.curriculum.map((m, i) => (
                <AccordionItem key={m.title} value={`module-${i}`} className="px-5 sm:px-6">
                  <AccordionTrigger className="text-base">
                    <span className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                      <span className="text-xs font-bold text-saffron-700 tabular">
                        मॉड्यूल {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">{m.title}</span>
                      <span className="text-sm font-medium text-muted">{m.lessons} कक्षाएँ</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {m.topics.map((t) => (
                        <li key={t} className="flex items-center gap-2.5 text-[0.9375rem] text-ink">
                          <PlayCircle className="size-4 shrink-0 text-faint" aria-hidden="true" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          <section id="faculty" className="scroll-mt-36 pt-10">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-display text-2xl font-bold text-navy-900">फ़ैकल्टी</h2>
              <Badge variant="saffron" size="sm">
                नमूना प्रोफ़ाइल
              </Badge>
            </div>
            <p className="mt-2 text-sm text-muted">
              ये काल्पनिक नमूना प्रोफ़ाइल हैं; वास्तविक फ़ैकल्टी विवरण लॉन्च से पहले जोड़े जाएँगे।
            </p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {team.map((f) => (
                <li key={f.id} className="rounded-card border border-line bg-surface p-5">
                  <div className="flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className="grid size-12 shrink-0 place-items-center rounded-full bg-navy-900 font-hindi text-base font-bold text-white"
                    >
                      {f.name[0]}
                    </span>
                    <div>
                      <p className="font-bold text-navy-900">{f.name}</p>
                      <p className="text-sm text-saffron-700">{f.role}</p>
                    </div>
                  </div>
                  <p className="mt-3.5 text-sm leading-[1.8] text-muted">{f.bio}</p>
                  <ul className="mt-3.5 flex flex-wrap gap-1.5">
                    {f.subjects.map((s) => (
                      <li key={s} className="rounded-full bg-paper px-2.5 py-1 text-xs font-medium text-navy-800">
                        {s}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          <section id="features" className="scroll-mt-36 pt-10">
            <h2 className="font-display text-2xl font-bold text-navy-900">कोर्स की सुविधाएँ</h2>
            <ul className="mt-5 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
              {course.features.map((f) => (
                <li key={f.title} className="flex gap-4 bg-surface p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-navy-50 text-navy-800">
                    <Icon name={f.icon} className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-navy-900">{f.title}</span>
                    <span className="mt-0.5 block text-sm leading-[1.7] text-muted">{f.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section id="faq" className="scroll-mt-36 pt-10">
            <h2 className="mb-5 font-display text-2xl font-bold text-navy-900">अक्सर पूछे जाने वाले प्रश्न</h2>
            <FaqList faqs={course.faqs} withSchema />
          </section>
        </div>

        {/* Enroll card */}
        <aside className="order-first lg:order-none" aria-label="कोर्स शुल्क और नामांकन">
          <div className="relative z-10 -mt-6 overflow-hidden rounded-panel border border-line bg-surface shadow-lift lg:sticky lg:top-24 lg:-mt-64">
            <Thumbnail
              theme={course.thumbnail.theme}
              icon={course.thumbnail.icon}
              label={course.thumbnail.label}
              title={course.title}
              meta={course.mode === "live" ? "लाइव बैच" : "रिकॉर्डेड"}
              className="hidden lg:block"
            />
            <div className="p-6">
              <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="text-[2rem] leading-none font-extrabold text-navy-900 tabular">
                  {formatPrice(course.salePrice)}
                </span>
                {off > 0 && (
                  <>
                    <span className="text-lg text-faint line-through tabular">{formatPrice(course.price)}</span>
                    <Badge variant="success" size="sm">
                      {off}% छूट
                    </Badge>
                  </>
                )}
              </p>
              <p className="mt-2 text-xs text-muted">नमूना मूल्य · सभी करों सहित</p>
              <div className="mt-5 grid gap-2.5">
                <EnrollButton
                  courseSlug={course.slug}
                  courseTitle={course.title}
                  salePrice={course.salePrice}
                  size="lg"
                  className="w-full"
                />
                <Button asChild variant="outline" size="lg" className="w-full">
                  <Link href={`/contact?course=${course.slug}`}>
                    <MessageCircle aria-hidden="true" />
                    काउंसलर से बात करें
                  </Link>
                </Button>
              </div>
              <p className="mt-6 text-sm font-bold text-navy-900">इस कोर्स में शामिल</p>
              <ul className="mt-3 grid gap-2.5">
                {course.features.slice(0, 5).map((f) => (
                  <li key={f.title} className="flex items-center gap-2.5 text-sm text-ink">
                    <Icon name={f.icon} className="size-4 shrink-0 text-saffron-600" />
                    {f.title}
                  </li>
                ))}
                <li className="flex items-center gap-2.5 text-sm text-ink">
                  <Hourglass className="size-4 shrink-0 text-saffron-600" aria-hidden="true" />
                  {course.validity} की वैधता
                </li>
              </ul>
              <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                <ShareButton title={course.title} />
                <span className="text-xs text-faint">कोड: {course.slug.slice(0, 18)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Related */}
      <section className="border-t border-line bg-surface py-10 md:py-12" aria-labelledby="related-heading">
        <div className="container-page">
          <h2 id="related-heading" className="font-display text-2xl font-bold text-navy-900 sm:text-[1.75rem]">
            इनसे भी जुड़ें
          </h2>
          <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((c) => (
              <li key={c.slug}>
                <CourseCard course={c} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mobile sticky enroll bar */}
      <div className="sticky bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur lg:hidden">
        <div className="container-page flex items-center justify-between gap-4 py-3">
          <div>
            <p className="text-lg leading-tight font-extrabold text-navy-900 tabular">{formatPrice(course.salePrice)}</p>
            {off > 0 && <p className="text-xs text-faint line-through tabular">{formatPrice(course.price)}</p>}
          </div>
          <EnrollButton courseSlug={course.slug} courseTitle={course.title} salePrice={course.salePrice} />
        </div>
      </div>
    </>
  );
}
