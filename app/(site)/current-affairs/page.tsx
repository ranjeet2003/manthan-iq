import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Newspaper, Send } from "lucide-react";
import { articleCategories, articles, quizOfTheDay, toArticleSummary } from "@/data/current-affairs";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { formatDateHi } from "@/lib/utils";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ArticleExplorer } from "@/components/current-affairs/article-explorer";
import { QuizCard } from "@/components/current-affairs/quiz-card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = buildMetadata({
  title: "करंट अफ़ेयर्स — डेली, संपादकीय विश्लेषण व मासिक संकलन",
  description:
    "UPPCS, RO/ARO, PET और अन्य राज्य परीक्षाओं के लिए हिंदी में डेली करंट अफ़ेयर्स, समाचार विश्लेषण, संपादकीय विश्लेषण, UP विशेष और मासिक संकलन।",
  path: "/current-affairs",
});

export default function CurrentAffairsPage() {
  const summaries = articles.map(toArticleSummary);
  const categories = articleCategories.map(({ id, label }) => ({ id, label }));
  const latest = articles[0]?.date;

  return (
    <>
      {/* Masthead */}
      <section className="border-b border-line bg-surface">
        <div className="container-page py-8 sm:py-10">
          <Breadcrumbs items={[{ label: "करंट अफ़ेयर्स" }]} />
          <div className="rule-double mt-6 pt-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-bold text-saffron-700">
                  परीक्षा की दृष्टि से · हिंदी में
                </p>
                <h1 className="mt-2 font-display text-[2.2rem] leading-tight font-bold text-navy-900 sm:text-[3rem]">
                  करंट अफ़ेयर्स
                </h1>
                <p className="mt-3 max-w-2xl leading-[1.85] text-muted">
                  रोज़ की ख़बरों से लेकर संपादकीय विश्लेषण तक — हर लेख में प्रारंभिक और मुख्य परीक्षा के लिए
                  उपयोगी बिंदु, अभ्यास प्रश्न और पाठ्यक्रम से जुड़ाव।
                </p>
              </div>
              {latest && (
                <p className="shrink-0 text-sm md:text-right">
                  <span className="block text-xs text-muted">नवीनतम अपडेट</span>
                  <span className="font-semibold text-navy-900">{formatDateHi(latest)}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="container-page grid grid-cols-1 gap-12 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
        <section aria-label="लेख सूची">
          <Suspense fallback={<ArticleExplorer articles={summaries} categories={categories} />}>
            <ArticleExplorer articles={summaries} categories={categories} syncUrl />
          </Suspense>
        </section>

        <aside className="grid content-start gap-6 lg:sticky lg:top-24 lg:self-start" aria-label="सहायक सामग्री">
          <QuizCard question={quizOfTheDay} title="डेली क्विज़" tone="white" />

          <div className="rounded-card border border-line bg-surface p-5">
            <p className="flex items-center gap-2 font-bold text-navy-900">
              <Newspaper className="size-5 text-saffron-600" aria-hidden="true" />
              मासिक PDF संकलन
            </p>
            <p className="mt-2 text-sm leading-[1.8] text-muted">
              महीने भर के करंट अफ़ेयर्स विषयवार, अभ्यास प्रश्नों के साथ।
            </p>
            <Link
              href="/study-material?category=monthly"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline-offset-4 hover:underline"
            >
              संकलन देखें
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-card bg-navy-900 p-5 text-white">
            <p className="font-bold">रोज़ाना अपडेट Telegram पर</p>
            <p className="mt-1.5 text-sm leading-[1.8] text-white/65">
              डेली करंट अफ़ेयर्स और क्विज़ की सूचना सीधे अपने फ़ोन पर पाएँ।
            </p>
            <Button asChild variant="accent" size="sm" className="mt-4">
              <a href={siteConfig.social.telegram} target="_blank" rel="noopener noreferrer">
                <Send aria-hidden="true" />
                चैनल से जुड़ें
              </a>
            </Button>
          </div>

          <div className="rounded-card border border-line bg-surface p-5">
            <p className="font-bold text-navy-900">श्रेणियाँ</p>
            <ul className="mt-3 grid gap-3">
              {articleCategories.map((c) => (
                <li key={c.id}>
                  <Link href={`/current-affairs?category=${c.id}`} className="group block">
                    <span className="text-sm font-semibold text-navy-900 group-hover:text-saffron-700">{c.label}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted">{c.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
