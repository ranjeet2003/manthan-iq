import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Clock, Mail, MapPin, Phone, Smartphone } from "lucide-react";
import { courses } from "@/data/courses";
import { testSeries } from "@/data/test-series";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { SocialLinks } from "@/components/shared/social-icons";
import { DemoNote } from "@/components/shared/misc";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = buildMetadata({
  title: "संपर्क करें",
  description:
    "कोर्स, टेस्ट सीरीज़, नामांकन या तकनीकी सहायता से जुड़े प्रश्नों के लिए Manthan IQ टीम से संपर्क करें।",
  path: "/contact",
});

const channels = [
  { icon: Phone, label: "फ़ोन / WhatsApp", value: siteConfig.contact.phone },
  { icon: Mail, label: "ईमेल", value: siteConfig.contact.email },
  { icon: MapPin, label: "पता", value: siteConfig.contact.address },
  { icon: Clock, label: "कार्य समय", value: siteConfig.contact.hours },
];

export default function ContactPage() {
  const courseOptions = courses.map((c) => ({ slug: c.slug, title: c.title }));
  const seriesOptions = testSeries.map((s) => ({ slug: s.slug, title: s.title }));

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "संपर्क" }]}
        eyebrow="संपर्क करें"
        title="हम आपकी सहायता के लिए यहाँ हैं"
        description="कोर्स चुनने में दुविधा हो, नामांकन से जुड़ा प्रश्न हो या तकनीकी समस्या — हमें बताइए, हमारी टीम आपकी मदद करेगी।"
      />

      <div className="container-page grid gap-10 py-12 md:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <ul className="grid gap-3">
            {channels.map(({ icon: CIcon, label, value }) => (
              <li key={label} className="flex items-start gap-4 rounded-card border border-line bg-surface p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-navy-50 text-navy-800">
                  <CIcon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-bold text-muted">{label}</span>
                  <span className="mt-1 block font-semibold text-navy-900">{value}</span>
                </span>
              </li>
            ))}
          </ul>
          <DemoNote className="mt-4">
            संपर्क विवरण प्लेसहोल्डर हैं। लॉन्च से पहले data/site.ts में सत्यापित फ़ोन, ईमेल, पता और कार्य समय जोड़ें।
          </DemoNote>

          <div className="mt-8 rounded-card border border-line bg-surface p-6">
            <p className="font-bold text-navy-900">हमसे जुड़े रहें</p>
            <p className="mt-1.5 text-sm leading-[1.8] text-muted">
              निःशुल्क कक्षाओं, करंट अफ़ेयर्स और नई सामग्री की सूचना के लिए हमारे आधिकारिक चैनल।
            </p>
            <SocialLinks tone="light" className="mt-4" />
            <a
              href={siteConfig.app.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 underline-offset-4 hover:underline"
            >
              <Smartphone className="size-4" aria-hidden="true" />
              Manthan IQ ऐप (Google Play)
            </a>
          </div>

          <div className="mt-8">
            <p className="text-sm font-bold text-navy-900">त्वरित सहायता</p>
            <ul className="mt-3 grid gap-2 text-sm">
              <li>
                <Link href="/#faq" className="inline-flex items-center gap-1.5 text-navy-800 hover:text-navy-900 hover:underline">
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                  अक्सर पूछे जाने वाले प्रश्न
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="inline-flex items-center gap-1.5 text-navy-800 hover:text-navy-900 hover:underline">
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                  रिफ़ंड नीति
                </Link>
              </li>
              <li>
                <Link href="/courses" className="inline-flex items-center gap-1.5 text-navy-800 hover:text-navy-900 hover:underline">
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                  सभी कोर्स देखें
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Suspense fallback={<ContactForm courses={courseOptions} testSeries={seriesOptions} />}>
          <ContactForm courses={courseOptions} testSeries={seriesOptions} syncUrl />
        </Suspense>
      </div>
    </>
  );
}
