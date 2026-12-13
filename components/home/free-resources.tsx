import Link from "next/link";
import { ArrowRight, ArrowUpRight, Send } from "lucide-react";
import { resourceCategories, studyResources } from "@/data/study-material";
import { siteConfig } from "@/data/site";
import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

const spineColors = ["#142B45", "#1D5560", "#6E2B33", "#2D5A43", "#33407A", "#8A5A14"];

export function FreeResources() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="निःशुल्क अध्ययन सामग्री"
          title="तैयारी का पुस्तकालय, हर विद्यार्थी के लिए खुला"
          description="NCERT सार से लेकर पिछले वर्षों के प्रश्न और माइंड मैप्स तक — व्यवस्थित, हिंदी में और परीक्षा के अनुरूप।"
          action={
            <Button asChild variant="outline">
              <Link href="/study-material">
                पूरी लाइब्रेरी देखें
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          }
        />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resourceCategories.map((cat, i) => {
            const count = studyResources.filter((r) => r.category === cat.id).length;
            return (
              <Reveal as="li" key={cat.id} delay={(i % 3) * 0.05}>
                <Link
                  href={`/study-material?category=${cat.id}`}
                  className="group relative flex h-full items-start gap-4 overflow-hidden rounded-card border border-line bg-surface py-5 pr-5 pl-7 transition-[border-color,box-shadow] duration-300 hover:border-navy-200 hover:shadow-soft"
                >
                  {/* book spine */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-2 transition-[width] duration-300 group-hover:w-2.5"
                    style={{ backgroundColor: spineColors[i % spineColors.length] }}
                  />
                  <span className="grid size-12 shrink-0 place-items-center rounded-[12px] bg-paper text-navy-800 ring-1 ring-line">
                    <Icon name={cat.icon} className="size-[22px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-bold text-navy-900">{cat.label}</span>
                      <ArrowUpRight
                        className="size-4 shrink-0 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-navy-900"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-1 block text-sm leading-[1.7] text-muted">{cat.description}</span>
                    <span className="mt-3 inline-block rounded-full bg-paper px-2.5 py-1 text-xs font-semibold text-navy-800">
                      {count} संसाधन
                    </span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-card border border-dashed border-line-strong bg-paper-deep px-6 py-5 sm:flex-row sm:items-center">
          <p className="text-[0.9375rem] text-navy-800">
            <span className="font-bold">नई PDF सबसे पहले पाएँ —</span> नोट्स और मासिक संकलन की सूचना हमारे
            आधिकारिक Telegram चैनल पर दी जाती है।
          </p>
          <Button asChild variant="primary" size="sm">
            <a href={siteConfig.social.telegram} target="_blank" rel="noopener noreferrer">
              <Send aria-hidden="true" />
              Telegram चैनल
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
