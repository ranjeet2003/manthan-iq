import Link from "next/link";
import type { LegalDocument } from "@/data/legal";
import { legalNav } from "@/data/navigation";
import { PageHero } from "./page-hero";
import { DemoNote } from "./misc";

export function LegalPage({ doc, path }: { doc: LegalDocument; path: string }) {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: doc.title }]}
        eyebrow="नीतियाँ"
        title={doc.title}
        description={doc.summary}
      />
      <div className="container-page grid gap-10 py-12 md:py-16 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="इस पेज पर" className="rounded-card border border-line bg-surface p-5">
            <p className="text-xs font-bold text-muted">इस पेज पर</p>
            <ol className="mt-3 grid gap-2">
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-sm text-navy-800 hover:text-navy-900 hover:underline">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <nav aria-label="अन्य नीतियाँ" className="mt-4 rounded-card border border-line bg-surface p-5">
            <p className="text-xs font-bold text-muted">अन्य नीतियाँ</p>
            <ul className="mt-3 grid gap-2">
              {legalNav.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={l.href === path ? "page" : undefined}
                    className="text-sm text-navy-800 hover:text-navy-900 hover:underline aria-[current=page]:font-bold aria-[current=page]:text-navy-900"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0">
          <DemoNote>
            यह संपादन योग्य प्लेसहोल्डर सामग्री है। [कोष्ठक] में दी गई जानकारी बदलें और प्रकाशन से पहले किसी
            कानूनी विशेषज्ञ से समीक्षा अवश्य कराएँ।
          </DemoNote>
          <p className="mt-6 text-sm text-muted">अंतिम अद्यतन: {doc.lastUpdated}</p>
          <div className="legal-content">
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id}>
                <h2>{s.heading}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
