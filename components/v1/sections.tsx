import Link from "next/link";
import { ArrowRight, Info, MessageCircle, Play, Plus } from "lucide-react";
import { courses, getFeaturedCourses, toCourseSummary } from "@/data/courses";
import { exams } from "@/data/exams";
import { faqs } from "@/data/faqs";
import { reasons, steps } from "@/data/home";
import { platformHighlights, siteConfig } from "@/data/site";
import { testSeries, testSeriesTypes } from "@/data/test-series";
import { testimonials } from "@/data/testimonials";
import { Icon } from "@/components/shared/icon";
import { cn, formatDateHi } from "@/lib/utils";
import { getLatestVideos, watchUrl } from "@/lib/youtube";
import { OmrPicture, PaperBoat, PotOnRipples, Rope, Wave, WaveEdge } from "./art";
import { CourseTickets } from "./course-tickets";
import { ExamExplorer } from "./exam-explorer";
import { Title, btn } from "./ui";

export function V1Exams() {
  const list = exams.map((e) => ({
    ...e,
    courses: courses
      .filter((c) => c.exam === e.id)
      .map(({ slug, title, mode }) => ({ slug, title, mode })),
  }));
  return (
    <section id="exams" className="scroll-mt-20 pt-8 pb-12 lg:pt-10 lg:pb-16">
      <div className="container-page">
        <Title
          title="अपनी परीक्षा चुनें, तैयारी की सही राह पाएँ"
          description="उत्तर प्रदेश की प्रमुख प्रतियोगी परीक्षाओं के लिए अलग-अलग तैयार किए गए कोर्स, टेस्ट और अध्ययन सामग्री।"
        />
        <ExamExplorer exams={list} />
        <div className="mt-5 flex flex-col gap-4 rounded-[28px] bg-peach-100 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p className="text-lg leading-[1.5] text-sea-900">
            <strong className="block text-[1.375rem] leading-[1.35]">अपनी परीक्षा नहीं मिली?</strong>
            हमें बताइए — हम सही कोर्स चुनने में आपकी मदद करेंगे।
          </p>
          <Link href="/contact" className={cn(btn.sea, "self-start sm:self-auto")}>
            मार्गदर्शन लें
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function V1Courses() {
  return (
    <section className="bg-sea-50">
      <WaveEdge flip className="text-white" />
      <div className="container-page pt-6 pb-12 lg:pt-8 lg:pb-16">
        <Title
          title="आपकी परीक्षा के लिए चुने हुए कोर्स"
          description="लाइव बैच में शिक्षकों के साथ पढ़ें या रिकॉर्डेड कोर्स से अपनी गति पर — हर कोर्स परीक्षा के नवीनतम पैटर्न के अनुरूप।"
          action={
            <Link href="/courses" className={btn.outline}>
              सभी कोर्स देखें
              <ArrowRight aria-hidden="true" />
            </Link>
          }
        />
        <CourseTickets courses={getFeaturedCourses(6).map(toCourseSummary)} />
        <p className="mt-6 text-[0.9375rem] leading-[1.6] text-muted">
          कोर्स शुल्क, बैच तिथियाँ और शिक्षकों के नाम नमूना हैं। वास्तविक विवरण नामांकन के समय छात्र पोर्टल या ऐप पर देखें।
        </p>
      </div>
    </section>
  );
}

function Reason({ reason }: { reason: (typeof reasons)[number] }) {
  return (
    <li className="flex gap-4">
      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-sea-700 text-white">
        <Icon name={reason.icon} className="size-6" />
      </span>
      <div>
        <h3 className="text-[1.375rem] leading-[1.35] font-bold text-sea-900">{reason.title}</h3>
        <p className="mt-1.5 text-base leading-[1.65] text-muted">{reason.detail}</p>
      </div>
    </li>
  );
}

export function V1Why() {
  return (
    <section className="py-12 lg:py-16">
      <div className="container-page">
        <Title
          center
          title="तैयारी जो दिशा भी दे और भरोसा भी"
          description="हमारा ध्यान दिखावे पर नहीं, बल्कि उस व्यवस्थित पढ़ाई पर है जो एक हिंदी माध्यम अभ्यर्थी को परीक्षा हॉल तक आत्मविश्वास के साथ पहुँचाती है।"
        />
        <div className="mt-12 grid items-center gap-x-12 gap-y-10 md:grid-cols-2 xl:grid-cols-[1fr_minmax(0,400px)_1fr]">
          <PotOnRipples className="mx-auto w-full max-w-[280px] md:col-span-2 xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:max-w-[400px]" />
          <ul className="grid gap-10 xl:col-start-1 xl:row-start-1">
            {reasons.slice(0, 3).map((r) => (
              <Reason key={r.title} reason={r} />
            ))}
          </ul>
          <ul className="grid gap-10 xl:col-start-3 xl:row-start-1">
            {reasons.slice(3).map((r) => (
              <Reason key={r.title} reason={r} />
            ))}
          </ul>
        </div>
        <figure className="mt-16 flex flex-col gap-6 rounded-[28px] bg-sea-900 p-7 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div>
            <blockquote className="max-w-[26em] text-[1.625rem] leading-[1.4] font-bold text-balance sm:text-[2.125rem]">
              {siteConfig.mission}
            </blockquote>
            <figcaption className="mt-3 text-base text-sea-200">Manthan IQ का उद्देश्य</figcaption>
          </div>
          <Link href="/about" className={cn(btn.light, "self-start lg:self-auto")}>
            हमारे बारे में जानें
            <ArrowRight aria-hidden="true" />
          </Link>
        </figure>
      </div>
    </section>
  );
}

export function V1Tests() {
  return (
    <section className="bg-sea-100 py-12 lg:py-16">
      <div className="container-page">
        <Title
          title="परीक्षा से पहले, परीक्षा जैसा अभ्यास"
          description="वास्तविक पैटर्न पर आधारित टेस्ट, हर प्रश्न की विस्तृत व्याख्या और विषयवार प्रदर्शन विश्लेषण — ताकि परीक्षा के दिन कुछ भी नया न लगे।"
          action={
            <div className="flex flex-wrap gap-3">
              <Link href="/test-series" className={btn.coral}>
                सभी टेस्ट सीरीज़ देखें
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link href="/study-material?category=pyq" className={btn.light}>
                PYQ संग्रह देखें
              </Link>
            </div>
          }
        />
        <ul className="swipe-row mt-8 md:mt-10 md:grid-cols-2 md:gap-5 xl:grid-cols-4">
          {testSeriesTypes.map((t) => (
            <li key={t.id}>
              <Link
                href={`/test-series?type=${t.id}`}
                className="group flex h-full flex-col rounded-[28px] bg-white p-7 transition-transform duration-300 hover:-translate-y-1.5 motion-reduce:transition-none"
              >
                <OmrPicture name={t.id} className="w-full max-w-[260px]" />
                <span className="mt-7 flex items-start justify-between gap-3 text-[1.5rem] leading-[1.25] font-extrabold text-sea-900">
                  {t.label}
                  <ArrowRight
                    className="mt-1 size-5 shrink-0 text-sea-600 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-2 text-base leading-[1.6] text-muted">{t.description}</span>
                <span className="mt-auto pt-4 text-base font-bold text-sea-700">
                  {testSeries.filter((s) => s.type === t.id).length} सीरीज़
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function V1Steps() {
  return (
    <section className="overflow-hidden bg-peach-100 py-12 lg:py-16">
      <div className="container-page">
        <Title
          center
          title="तीन सरल कदम, एक स्पष्ट लक्ष्य"
          description="पहली कक्षा से परीक्षा हॉल तक — Manthan IQ के साथ आपकी तैयारी का सफ़र।"
        />
      </div>
      <div className="relative mt-12">
        <Rope className="absolute top-2 left-0 hidden h-20 w-full md:block" />
        <ol className="container-page relative grid gap-12 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col items-center text-center">
              <span className="optical grid size-24 place-items-center rounded-full border-[6px] border-peach-100 bg-coral-600 text-[2.75rem] leading-none font-extrabold text-white">
                {i + 1}
              </span>
              <h3 className="mt-5 text-[1.625rem] leading-[1.3] font-extrabold text-sea-900">{s.title}</h3>
              <p className="mt-2 max-w-[24em] text-base leading-[1.65] text-sea-950/75">{s.detail}</p>
              <Link
                href={s.link.href.replace("/#", "#")}
                className="mt-2 inline-flex min-h-11 items-center gap-2 text-base font-bold text-sea-700 underline underline-offset-4 hover:text-sea-950"
              >
                {s.link.label}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function V1Testimonials() {
  return (
    <section className="py-12 lg:py-16">
      <div className="container-page">
        <Title title="तैयारी के सफ़र की कुछ झलकियाँ" />
        <p className="mt-5 flex max-w-4xl items-start gap-3 rounded-2xl bg-peach-100 px-5 py-4 text-base leading-[1.6] text-sea-900">
          <Info className="mt-0.5 size-5 shrink-0 text-coral-600" aria-hidden="true" />
          <span>
            <strong>डेमो सामग्री:</strong> ये नमूना प्रशंसापत्र काल्पनिक नामों के साथ केवल डिज़ाइन प्रदर्शन के लिए हैं — ये
            वास्तविक छात्र समीक्षाएँ नहीं हैं। लॉन्च से पहले इन्हें सत्यापित अनुभवों से बदला जाएगा।
          </span>
        </p>
        <ul className="swipe-row mt-6 md:mt-8 md:grid-cols-2 md:gap-x-5 md:gap-y-8 xl:grid-cols-4">
          {testimonials.map((t, i) => (
            <li key={t.id}>
              <figure className="flex h-full flex-col">
                <blockquote
                  className={cn(
                    "relative flex-1 rounded-3xl p-6 text-lg leading-[1.6] font-medium",
                    i % 2 ? "bg-sea-700 text-white" : "bg-sea-50 text-sea-900",
                  )}
                >
                  “{t.quote}”
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -bottom-4 left-8 h-5 w-7 [clip-path:polygon(0_0,100%_0,0_100%)]",
                      i % 2 ? "bg-sea-700" : "bg-sea-50",
                    )}
                  />
                </blockquote>
                <figcaption className="mt-6 pl-2 leading-[1.4]">
                  <span className="block text-lg font-bold text-sea-900">{t.name}</span>
                  <span className="text-[0.9375rem] text-muted">
                    {t.exam} · {t.district}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const screens = ["bg-coral-600", "bg-sea-600", "bg-sea-700", "bg-coral-700", "bg-sea-600"];

export async function V1Videos() {
  const videos = (await getLatestVideos()).slice(0, 5);
  return (
    <section className="bg-sea-900">
      <WaveEdge flip className="text-white" />
      <div className="container-page pt-6 pb-12 lg:pt-8 lg:pb-16">
        <Title
          light
          title={`${platformHighlights[0].value} विद्यार्थियों की लर्निंग कम्युनिटी से जुड़ें`}
          description="अवधारणा-आधारित वीडियो कक्षाएँ, PYQ चर्चा और करंट अफ़ेयर्स — Manthan IQ के YouTube चैनल पर निःशुल्क।"
          action={
            <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" className={btn.coral}>
              <Play className="fill-current" aria-hidden="true" />
              चैनल देखें
              <span className="sr-only"> (नई विंडो में खुलेगा)</span>
            </a>
          }
        />
        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 xl:grid xl:grid-cols-5">
          {videos.map((v, i) => (
            <li key={v.id} className="w-[270px] shrink-0 snap-start xl:w-auto">
              <a
                href={watchUrl(v.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-full text-white"
              >
                <span
                  className={cn(
                    "relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-3xl p-5",
                    screens[i % screens.length],
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -right-12 -bottom-14 size-48 rounded-full bg-white/10 shadow-[0_0_0_28px_rgb(255_255_255/0.07)]"
                  />
                  <span className="relative text-[1.625rem] leading-[1.2] font-extrabold text-balance">{v.topic}</span>
                  <span className="relative flex items-center justify-between">
                    <span className="rounded-full bg-sea-950/55 px-3 py-1.5 text-sm leading-none font-semibold">{formatDateHi(v.date, false)}</span>
                    <span className="grid size-12 place-items-center rounded-full bg-white text-coral-600 transition-transform group-hover:scale-110 motion-reduce:transition-none">
                      <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                </span>
                <span className="mt-4 block text-lg leading-[1.45] font-bold decoration-2 underline-offset-4 group-hover:underline">
                  {v.title}
                </span>
                <span className="sr-only"> (YouTube पर नई विंडो में खुलेगा)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[0.9375rem] leading-[1.6] text-sea-200">
          सभी वीडियो Manthan IQ के आधिकारिक YouTube चैनल पर खुलते हैं।
        </p>
      </div>
    </section>
  );
}

export function V1Faq() {
  const half = Math.ceil(faqs.length / 2);
  return (
    <section id="faq" className="scroll-mt-20 py-12 lg:py-16">
      <div className="container-page">
        <Title
          center
          title="आपके प्रश्न, हमारे उत्तर"
          description="नामांकन, कक्षाओं, टेस्ट सीरीज़ और अध्ययन सामग्री से जुड़े सामान्य प्रश्न।"
        />
        <div className="mt-10 grid items-start gap-3 lg:grid-cols-2 lg:gap-5">
          {[faqs.slice(0, half), faqs.slice(half)].map((column, c) => (
            <div key={c} className="grid gap-3">
              {column.map((f) => (
                <details
                  key={f.question}
                  name="v1-faq"
                  className="group rounded-3xl bg-sea-50 transition-colors open:bg-sea-100"
                >
                  <summary className="optical flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-5 rounded-3xl px-6 text-lg leading-[1.4] font-bold text-sea-900 sm:text-xl [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <span className="optical-skip grid size-10 shrink-0 place-items-center rounded-full bg-white text-sea-700 transition-transform group-open:rotate-45 motion-reduce:transition-none">
                      <Plus className="size-5" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="px-6 pb-6 text-base leading-[1.7] text-muted">{f.answer}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-lg leading-[1.6] text-muted">
          आपका प्रश्न यहाँ नहीं है?{" "}
          <Link href="/contact" className="font-bold text-sea-700 underline underline-offset-4 hover:text-sea-900">
            हमसे संपर्क करें
          </Link>
        </p>
      </div>
    </section>
  );
}

/** Closing call to action: the sea again, calm, running into the footer. */
export function V1Closing() {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-b from-peach-50 to-peach-200">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <span className="absolute -bottom-28 left-1/2 size-[320px] -translate-x-1/2 rounded-full bg-linear-to-b from-[#ffb08f] to-[#ff6f4f] lg:-bottom-44 lg:size-[480px]" />
        <Wave className="h-[170px] text-sea-200 lg:h-[220px]" rise={60} seconds={46} />
        <Wave className="h-[130px] text-sea-400 lg:h-[165px]" rise={76} seconds={34} />
        <PaperBoat className="absolute bottom-[92px] left-[12%] w-28 animate-float-slow motion-reduce:animate-none lg:bottom-[112px] lg:left-[18%] lg:w-40" />
        <Wave className="h-[94px] text-sea-600 lg:h-[115px]" rise={84} seconds={26} />
        <Wave className="h-[52px] text-sea-950 lg:h-[64px]" rise={70} seconds={20} crest={false} />
      </div>
      <div className="container-page flex flex-col items-center pt-12 pb-[270px] text-center lg:pt-16 lg:pb-[340px]">
        <h2 className="max-w-[16em] text-[2.25rem] leading-[1.2] font-extrabold text-balance text-sea-900 sm:text-[3.25rem] lg:text-[4rem]">
          अपनी परीक्षा चुनें, आज से तैयारी शुरू करें
        </h2>
        <p className="mt-4 max-w-[38em] text-lg leading-[1.65] text-sea-950/80 sm:text-xl">
          सही कोर्स चुनने में दुविधा है? कोर्स देखें या हमारी टीम से मार्गदर्शन लें — निर्णय आपका, साथ हमारा।
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/courses" className={btn.coral}>
            कोर्स एक्सप्लोर करें
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link href="/contact" className={btn.light}>
            <MessageCircle aria-hidden="true" />
            मार्गदर्शन लें
          </Link>
        </div>
      </div>
    </section>
  );
}
