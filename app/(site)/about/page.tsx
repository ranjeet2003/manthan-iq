import type { Metadata } from "next";
import { Compass, Eye, HeartHandshake, Languages, Smartphone, Target, Wallet } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { toDevanagariDigits } from "@/lib/utils";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaBand } from "@/components/shared/cta-band";
import { LogoMark } from "@/components/shared/logo";
import { Reveal } from "@/components/shared/reveal";

export const metadata: Metadata = buildMetadata({
  title: "हमारे बारे में — मिशन, विज़न और शिक्षण दर्शन",
  description:
    "Manthan IQ का उद्देश्य गाँव-देहात से शहर तक हर हिंदी माध्यम अभ्यर्थी तक अनुभवी शिक्षकों का गुणवत्तापूर्ण मार्गदर्शन पहुँचाना है। जानिए हमारा मिशन, विज़न और पढ़ाने का तरीका।",
  path: "/about",
});

const philosophy = [
  {
    title: "समझ पहले, तथ्य बाद में",
    detail: "हम मानते हैं कि जो अवधारणा समझ में आ जाए, उससे जुड़े तथ्य स्वतः याद रहते हैं। इसलिए हर विषय ‘क्यों’ से शुरू होता है।",
  },
  {
    title: "परीक्षा का दृष्टिकोण",
    detail: "हर अध्याय को पिछले वर्षों के प्रश्नों और आयोग के रुझान से जोड़कर पढ़ाया जाता है, ताकि मेहनत सही दिशा में लगे।",
  },
  {
    title: "निरंतरता ही सफलता",
    detail: "रोज़ थोड़ा पढ़ना, रोज़ थोड़ा दोहराना — डेली क्विज़ और साप्ताहिक टेस्ट इसी अनुशासन को आदत बनाते हैं।",
  },
  {
    title: "हर प्रश्न का सम्मान",
    detail: "कोई भी शंका छोटी नहीं होती। डाउट सपोर्ट और लाइव कक्षाओं में प्रश्न पूछने को प्रोत्साहित किया जाता है।",
  },
];

const approach = [
  { step: "पढ़ें", detail: "संरचित लाइव या रिकॉर्डेड कक्षाएँ, अवधारणा से परीक्षा स्तर तक।" },
  { step: "समझें", detail: "संक्षिप्त नोट्स, माइंड मैप्स और उदाहरणों से गहरी पकड़।" },
  { step: "अभ्यास करें", detail: "डेली क्विज़, टॉपिक टेस्ट और उत्तर-लेखन से पक्की तैयारी।" },
  { step: "विश्लेषण करें", detail: "प्रदर्शन रिपोर्ट से कमज़ोरियाँ पहचानें और रणनीति सुधारें।" },
];

const commitments = [
  {
    icon: Languages,
    title: "भाषा कभी बाधा न बने",
    detail: "सरल, शुद्ध हिंदी में पढ़ाई — साथ में तकनीकी शब्दों के अंग्रेज़ी समकक्ष, ताकि कोई स्रोत अजनबी न लगे।",
  },
  {
    icon: Smartphone,
    title: "मोबाइल-प्रथम पढ़ाई",
    detail: "कम इंटरनेट में भी चलने वाली कक्षाएँ और ऐप, ताकि गाँव में रहकर भी तैयारी न रुके।",
  },
  {
    icon: Wallet,
    title: "किफ़ायती शिक्षा",
    detail: "गुणवत्तापूर्ण तैयारी हर परिवार की पहुँच में हो — इसलिए बड़ी मात्रा में निःशुल्क सामग्री भी।",
  },
  {
    icon: HeartHandshake,
    title: "मार्गदर्शन, केवल पढ़ाई नहीं",
    detail: "कोर्स चुनने से लेकर रणनीति बनाने तक — हमारी टीम हर कदम पर साथ देने का प्रयास करती है।",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "हमारे बारे में" }]}
        eyebrow="हमारे बारे में"
        title="हर हिंदी माध्यम अभ्यर्थी तक सही मार्गदर्शन"
        description="Manthan IQ उत्तर प्रदेश की प्रतियोगी परीक्षाओं की तैयारी करने वाले विद्यार्थियों के लिए एक हिंदी माध्यम शिक्षा मंच है — जहाँ कक्षाएँ, अभ्यास और करंट अफ़ेयर्स एक साथ मिलते हैं।"
      />

      {/* Name & story */}
      <section className="section">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="‘मंथन’ ही क्यों"
              title="निरंतर मंथन से ही निकलता है सफलता का अमृत"
            />
            <div className="mt-6 grid gap-4 text-[1.0625rem] leading-[1.9] text-[#3a4552]">
              <p>
                भारतीय परंपरा में ‘मंथन’ धैर्य, परिश्रम और निरंतरता का प्रतीक है — जहाँ लगातार प्रयास के बाद ही
                अमृत प्राप्त होता है। प्रतियोगी परीक्षा की तैयारी भी ऐसी ही यात्रा है: विषयों का गहन अध्ययन,
                बार-बार अभ्यास और अपनी गलतियों पर ईमानदार चिंतन।
              </p>
              <p>
                Manthan IQ इसी विचार पर आधारित है — एक ऐसा मंच जो हिंदी माध्यम के विद्यार्थियों को व्यवस्थित
                पढ़ाई, नियमित अभ्यास और भरोसेमंद मार्गदर्शन एक ही जगह उपलब्ध कराए। YouTube पर निःशुल्क कक्षाओं के
                साथ-साथ यहाँ संरचित कोर्स, टेस्ट सीरीज़, करंट अफ़ेयर्स और अध्ययन सामग्री भी मिलती है।
              </p>
            </div>
          </div>

          {/* Emblem */}
          <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[420px]">
            <div className="absolute inset-[6%] rounded-t-[999px] rounded-b-[24px] bg-navy-900" />
            <svg className="absolute inset-[6%] h-[88%] w-[88%]" viewBox="0 0 200 220" fill="none">
              {[84, 66, 48].map((r) => (
                <path key={r} d={`M${100 - r} 220V${104}a${r} ${r} 0 0 1 ${r * 2} 0V220`} stroke="white" strokeOpacity="0.08" />
              ))}
            </svg>
            <LogoMark framed className="absolute top-[31%] left-1/2 h-auto w-[62%] -translate-x-1/2" />
            <div className="absolute right-0 bottom-[10%] rounded-card border border-line bg-surface px-4 py-3 shadow-lift">
              <p className="font-display text-lg font-bold text-navy-900">{siteConfig.nameHi}</p>
              <p className="text-xs text-muted">{siteConfig.tagline}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="pb-10 md:pb-12">
        <div className="container-page grid gap-5 md:grid-cols-2">
          <Reveal className="h-full">
            <article className="h-full rounded-panel bg-navy-900 p-8 text-white sm:p-10">
              <span className="grid size-12 place-items-center rounded-[12px] bg-white/10 text-saffron-400">
                <Target className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-6 font-display text-2xl font-bold text-white">हमारा मिशन</h2>
              <p className="mt-3 text-[1.0625rem] leading-[1.9] text-white/75">
                {siteConfig.mission} हर विद्यार्थी को — चाहे वह किसी भी शहर, कस्बे या गाँव में हो — परीक्षा की तैयारी
                के लिए एक स्पष्ट, संरचित और किफ़ायती रास्ता देना।
              </p>
            </article>
          </Reveal>
          <Reveal className="h-full" delay={0.08}>
            <article className="h-full rounded-panel border border-line bg-surface p-8 sm:p-10">
              <span className="grid size-12 place-items-center rounded-[12px] bg-saffron-50 text-saffron-700">
                <Eye className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-6 font-display text-2xl font-bold text-navy-900">हमारा विज़न</h2>
              <p className="mt-3 text-[1.0625rem] leading-[1.9] text-muted">
                हिंदी माध्यम में प्रतियोगी परीक्षाओं की तैयारी के लिए सबसे भरोसेमंद मंच बनना — जहाँ गुणवत्ता,
                ईमानदारी और विद्यार्थियों की वास्तविक प्रगति ही सफलता का पैमाना हो।
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Teaching philosophy */}
      <section className="section border-y border-line bg-surface">
        <div className="container-page">
          <SectionHeading
            eyebrow="शिक्षण दर्शन"
            title="हम कैसे पढ़ाते हैं"
            description="चार सिद्धांत जो हमारी हर कक्षा, हर नोट्स और हर टेस्ट की नींव हैं।"
          />
          <ol className="mt-10 grid gap-px overflow-hidden rounded-panel border border-line bg-line md:grid-cols-2">
            {philosophy.map((p, i) => (
              <li key={p.title} className="flex gap-5 bg-surface p-7">
                <span className="font-display text-[2.2rem] leading-none font-bold text-saffron-500">
                  {toDevanagariDigits(i + 1)}
                </span>
                <span>
                  <span className="block text-lg font-bold text-navy-900">{p.title}</span>
                  <span className="mt-2 block text-[0.9375rem] leading-[1.85] text-muted">{p.detail}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Learning approach */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="सीखने का तरीका"
            title="पढ़ें, समझें, अभ्यास करें, विश्लेषण करें"
            description="एक सतत चक्र जो हर टॉपिक को परीक्षा के लिए तैयार करता है।"
          />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.step} delay={i * 0.06} className="relative rounded-card border border-line bg-surface p-6">
                <span className="text-xs font-bold text-saffron-700">चरण {toDevanagariDigits(i + 1)}</span>
                <p className="mt-2 font-display text-xl font-bold text-navy-900">{a.step}</p>
                <p className="mt-2 text-sm leading-[1.8] text-muted">{a.detail}</p>
                {i < approach.length - 1 && (
                  <span aria-hidden="true" className="absolute top-1/2 -right-3 z-10 hidden size-6 -translate-y-1/2 place-items-center rounded-full border border-line bg-paper text-xs text-saffron-600 lg:grid">
                    →
                  </span>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Commitment */}
      <section className="section border-t border-line bg-paper-deep">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="हमारी प्रतिबद्धता"
              title="हिंदी माध्यम के विद्यार्थियों के प्रति हमारा संकल्प"
              description="हम जानते हैं कि हिंदी माध्यम के अभ्यर्थियों के सामने सामग्री, मार्गदर्शन और संसाधनों की अलग चुनौतियाँ होती हैं। Manthan IQ इन्हीं चुनौतियों को ध्यान में रखकर बनाया गया है।"
            />
            <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-navy-900">
              <Compass className="size-4 text-saffron-600" aria-hidden="true" />
              {siteConfig.tagline}
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {commitments.map(({ icon: CIcon, title, detail }) => (
              <li key={title} className="rounded-card border border-line bg-surface p-6">
                <span className="grid size-11 place-items-center rounded-full bg-navy-900 text-saffron-400">
                  <CIcon className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-4 text-lg font-bold text-navy-900">{title}</p>
                <p className="mt-1.5 text-[0.9375rem] leading-[1.8] text-muted">{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-10 md:pt-12">
        <CtaBand />
      </div>
    </>
  );
}
