import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/shared/section-heading";
import { DemoNote } from "@/components/shared/misc";
import { Reveal } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";

/** One letter: two Devanagari initials ("रप") read as a syllable, not a monogram. */
function initialOf(name: string) {
  return name.trim().charAt(0);
}

function Initials({ name }: { name: string }) {
  return (
    <span
      aria-hidden="true"
      className="grid size-11 shrink-0 place-items-center rounded-full bg-navy-900 font-hindi text-base font-bold text-white"
    >
      {initialOf(name)}
    </span>
  );
}

export function Testimonials() {
  const [featured, ...rest] = testimonials;
  return (
    <section className="section bg-paper-deep">
      <div className="container-page">
        <SectionHeading
          eyebrow="विद्यार्थियों के अनुभव"
          title="तैयारी के सफ़र की कुछ झलकियाँ"
          action={
            <Badge variant="saffron" size="md">
              डेमो सामग्री
            </Badge>
          }
        />
        <DemoNote className="mt-6 max-w-3xl">
          ये नमूना प्रशंसापत्र काल्पनिक नामों के साथ केवल डिज़ाइन प्रदर्शन के लिए हैं — ये वास्तविक छात्र
          समीक्षाएँ नहीं हैं। लॉन्च से पहले इन्हें सत्यापित अनुभवों से बदला जाएगा।
        </DemoNote>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <figure className="relative flex h-full flex-col justify-between overflow-hidden rounded-panel bg-navy-900 p-8 text-white sm:p-10">
              <Quote className="size-10 text-saffron-500" aria-hidden="true" />
              <blockquote className="mt-6 font-display text-[1.35rem] leading-[1.75] font-semibold sm:text-[1.55rem]">
                “{featured.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                <span
                  aria-hidden="true"
                  className="grid size-11 place-items-center rounded-full bg-saffron-500 font-hindi text-base font-bold text-navy-950"
                >
                  {initialOf(featured.name)}
                </span>
                <span>
                  <span className="block font-semibold">{featured.name}</span>
                  <span className="text-sm text-white/60">
                    {featured.exam} · {featured.district}
                  </span>
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <ul className="grid gap-5">
            {rest.map((t, i) => (
              <Reveal as="li" key={t.id} delay={i * 0.06}>
                <figure className="h-full rounded-card border border-line bg-surface p-6">
                  <blockquote className="text-[0.975rem] leading-[1.85] text-ink">“{t.quote}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <Initials name={t.name} />
                    <span>
                      <span className="block text-sm font-semibold text-navy-900">{t.name}</span>
                      <span className="text-xs text-muted">
                        {t.exam} · {t.district}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
