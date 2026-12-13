import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookMarked, CalendarDays, Clock, PenLine, Target } from "lucide-react";
import {
  articles,
  getArticleBySlug,
  getCategoryLabel,
  getRelatedArticles,
} from "@/data/current-affairs";
import { siteConfig } from "@/data/site";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { formatDateHi } from "@/lib/utils";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import { ShareButton } from "@/components/shared/share-button";
import { DemoNote } from "@/components/shared/misc";
import { QuizCard } from "@/components/current-affairs/quiz-card";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/current-affairs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "लेख नहीं मिला" };
  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/current-affairs/${article.slug}`,
    type: "article",
    publishedTime: article.date,
    keywords: article.tags,
  });
}

function sectionId(i: number) {
  return `section-${i + 1}`;
}

export default async function ArticlePage({ params }: PageProps<"/current-affairs/[slug]">) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article.slug, 3);
  const categoryLabel = getCategoryLabel(article.category);
  const toc = article.body.map((s, i) => ({ id: sectionId(i), heading: s.heading })).filter((s) => s.heading);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.date,
          dateModified: article.date,
          inLanguage: "hi",
          articleSection: categoryLabel,
          keywords: article.tags.join(", "),
          mainEntityOfPage: absoluteUrl(`/current-affairs/${article.slug}`),
          author: { "@type": "Organization", name: `${siteConfig.name} संपादकीय टीम` },
          publisher: {
            "@type": "Organization",
            name: siteConfig.name,
            logo: { "@type": "ImageObject", url: absoluteUrl("/logo.svg") },
          },
        }}
      />

      <article>
        <header className="border-b border-line bg-surface">
          <div className="container-page py-8 sm:py-12">
            <Breadcrumbs
              items={[
                { label: "करंट अफ़ेयर्स", href: "/current-affairs" },
                { label: categoryLabel, href: `/current-affairs?category=${article.category}` },
                { label: article.title },
              ]}
            />
            <div className="mt-8">
              <p className="text-xs font-bold text-saffron-700">
                {categoryLabel} · {article.syllabusTag}
              </p>
              <h1 className="mt-3 font-display text-[1.85rem] leading-[1.4] font-bold text-navy-900 sm:text-[2.4rem]">
                {article.title}
              </h1>
              <p className="mt-4 font-hindi text-lg leading-[1.85] text-muted">{article.excerpt}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-sm text-muted">
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="size-4" aria-hidden="true" />
                  <time dateTime={article.date}>{formatDateHi(article.date)}</time>
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="size-4" aria-hidden="true" />
                  {article.readMinutes} मिनट पढ़ें
                </span>
                <span>{siteConfig.name} संपादकीय टीम</span>
                <ShareButton title={article.title} className="ml-auto" />
              </div>
            </div>
          </div>
        </header>

        <div className="container-page grid gap-12 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          <div className="min-w-0">
            {/* Key points */}
            <section aria-labelledby="key-points" className="rounded-card border border-saffron-200 bg-saffron-50/70 p-6">
              <h2 id="key-points" className="flex items-center gap-2 font-bold text-navy-900">
                <BookMarked className="size-5 text-saffron-700" aria-hidden="true" />
                मुख्य बिंदु
              </h2>
              <ul className="mt-4 grid gap-2.5">
                {article.keyPoints.map((p) => (
                  <li key={p} className="flex gap-3 text-[0.975rem] leading-[1.8] text-ink">
                    <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rotate-45 bg-saffron-600" />
                    {p}
                  </li>
                ))}
              </ul>
            </section>

            <div className="prose-hindi mt-4">
              {article.body.map((section, i) => (
                <section key={section.heading ?? i} id={sectionId(i)} className="scroll-mt-28">
                  {section.heading && <h2>{section.heading}</h2>}
                  {section.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                  {section.list && (
                    <ul>
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Exam relevance */}
            <section aria-labelledby="relevance" className="mt-12">
              <h2 id="relevance" className="font-display text-xl font-bold text-navy-900">
                परीक्षा की दृष्टि से महत्त्व
              </h2>
              <div className="mt-4 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
                <div className="bg-surface p-5">
                  <p className="flex items-center gap-2 text-sm font-bold text-navy-900">
                    <Target className="size-4 text-saffron-600" aria-hidden="true" />
                    प्रारंभिक परीक्षा
                  </p>
                  <p className="mt-2 text-[0.9375rem] leading-[1.8] text-muted">{article.relevance.prelims}</p>
                </div>
                <div className="bg-surface p-5">
                  <p className="flex items-center gap-2 text-sm font-bold text-navy-900">
                    <PenLine className="size-4 text-saffron-600" aria-hidden="true" />
                    मुख्य परीक्षा
                  </p>
                  <p className="mt-2 text-[0.9375rem] leading-[1.8] text-muted">{article.relevance.mains}</p>
                </div>
              </div>
            </section>

            <section aria-label="अभ्यास प्रश्न" className="mt-10">
              <QuizCard question={article.practiceQuestion} title="प्रारंभिक परीक्षा अभ्यास प्रश्न" tone="white" />
            </section>

            {article.mainsQuestion && (
              <section aria-labelledby="mains-q" className="mt-6 rounded-card border-l-4 border-navy-900 bg-surface p-6">
                <h2 id="mains-q" className="text-xs font-bold text-saffron-700">
                  मुख्य परीक्षा अभ्यास प्रश्न
                </h2>
                <p className="mt-2.5 font-display text-lg leading-[1.7] font-semibold text-navy-900">
                  {article.mainsQuestion}
                </p>
              </section>
            )}

            <ul className="mt-10 flex flex-wrap gap-2" aria-label="टैग">
              {article.tags.map((t) => (
                <li key={t}>
                  <Link
                    href={`/current-affairs?q=${encodeURIComponent(t)}`}
                    className="inline-block rounded-full border border-line-strong bg-surface px-3 py-1 text-sm font-medium text-navy-800 transition-colors hover:border-navy-900"
                  >
                    #{t}
                  </Link>
                </li>
              ))}
            </ul>

            <DemoNote className="mt-8">
              यह डेमो लेख स्थापित तथ्यों पर आधारित नमूना सामग्री है। प्रकाशन से पहले संपादकीय टीम द्वारा इसकी
              समीक्षा और अद्यतन किया जाना चाहिए।
            </DemoNote>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="लेख नेविगेशन">
            {toc.length > 0 && (
              <nav aria-label="इस लेख में" className="rounded-card border border-line bg-surface p-5">
                <p className="text-xs font-bold text-muted">इस लेख में</p>
                <ol className="mt-3 grid gap-2.5 border-l border-line">
                  {toc.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="-ml-px block border-l-2 border-transparent pl-3.5 text-sm leading-relaxed text-navy-800 transition-colors hover:border-saffron-500 hover:text-navy-900"
                      >
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <div className="mt-6 rounded-card bg-navy-900 p-5 text-white">
              <p className="font-display text-lg font-bold">इस विषय पर संरचित तैयारी</p>
              <p className="mt-1.5 text-sm leading-[1.8] text-white/65">
                करंट अफ़ेयर्स को स्थैतिक विषयों से जोड़कर पढ़ें — हमारे फ़ाउंडेशन कोर्स के साथ।
              </p>
              <Link
                href="/courses"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-400 hover:text-saffron-200"
              >
                कोर्स देखें
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-line bg-surface py-12 md:py-16" aria-labelledby="related-articles">
          <div className="container-page">
            <h2 id="related-articles" className="font-display text-2xl font-bold text-navy-900">
              संबंधित लेख
            </h2>
            <ul className="mt-6 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
              {related.map((a) => (
                <li key={a.slug} className="bg-surface">
                  <Link href={`/current-affairs/${a.slug}`} className="group block h-full p-6 transition-colors hover:bg-paper">
                    <p className="text-xs font-bold text-saffron-700">{getCategoryLabel(a.category)}</p>
                    <p className="mt-2 font-display text-lg leading-[1.55] font-bold text-navy-900 group-hover:text-navy-700">
                      {a.title}
                    </p>
                    <p className="mt-3 text-xs text-faint">
                      {formatDateHi(a.date)} · {a.readMinutes} मिनट
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
