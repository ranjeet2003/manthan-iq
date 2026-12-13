import Link from "next/link";
import { ArrowRight, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { resourceCategories, studyResources } from "@/data/study-material";
import { cn } from "@/lib/utils";
import { Title, btn } from "./ui";

// Uneven widths and offsets make the rows read as a stack of books.
const books = [
  "lg:ml-[7%] lg:mr-[4%] bg-coral-600 text-white",
  "lg:ml-[1%] lg:mr-[9%] bg-sea-200 text-sea-950",
  "lg:ml-[9%] lg:mr-[1%] bg-sea-700 text-white",
  "lg:ml-[3%] lg:mr-[6%] bg-gold text-sea-950",
  "lg:ml-[6%] lg:mr-[2%] bg-peach-200 text-sea-950",
  "lg:ml-0 lg:mr-0 bg-sea-900 text-white",
];

export function V1Library() {
  return (
    <section className="py-12 lg:py-16">
      <div className="container-page grid items-center gap-x-16 gap-y-12 lg:grid-cols-[5fr_7fr]">
        <div>
          <Title
            title="तैयारी का पुस्तकालय, हर विद्यार्थी के लिए खुला"
            description="NCERT सार से लेकर पिछले वर्षों के प्रश्न और माइंड मैप्स तक — व्यवस्थित, हिंदी में और परीक्षा के अनुरूप।"
          />
          <Link href="/study-material" className={cn(btn.sea, "mt-7")}>
            पूरी लाइब्रेरी देखें
            <ArrowRight aria-hidden="true" />
          </Link>
          <p className="mt-9 max-w-[34em] text-base leading-[1.65] text-muted">
            <strong className="text-sea-900">नई PDF सबसे पहले पाएँ —</strong> नोट्स और मासिक संकलन की सूचना हमारे
            आधिकारिक Telegram चैनल पर दी जाती है।
          </p>
          <a
            href={siteConfig.social.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex min-h-11 items-center gap-2 text-base font-bold text-sea-700 underline underline-offset-4 hover:text-sea-900"
          >
            <Send className="size-5" aria-hidden="true" />
            Telegram चैनल
            <span className="sr-only"> (नई विंडो में खुलेगा)</span>
          </a>
        </div>

        <div>
          <ul className="grid gap-1">
            {resourceCategories.map((r, i) => (
              <li key={r.id} className="min-w-0">
                <Link
                  href={`/study-material?category=${r.id}`}
                  className={cn(
                    "group flex min-h-[5.25rem] items-stretch overflow-hidden rounded-l-2xl rounded-r-md transition-transform duration-300 hover:translate-x-3 motion-reduce:transition-none",
                    books[i % books.length],
                  )}
                >
                  <span aria-hidden="true" className="ml-5 w-1.5 shrink-0 bg-current opacity-25" />
                  <span className="flex min-w-0 flex-1 items-center justify-between gap-4 px-5 py-3">
                    <span className="min-w-0">
                      <span className="block text-[1.375rem] leading-[1.25] font-extrabold">{r.label}</span>
                      <span className="mt-1 block text-[0.9375rem] leading-[1.4]">{r.description}</span>
                    </span>
                    <span className="hidden shrink-0 text-[0.9375rem] font-semibold whitespace-nowrap sm:block">
                      {studyResources.filter((s) => s.category === r.id).length} संसाधन
                    </span>
                  </span>
                  {/* page edges */}
                  <span
                    aria-hidden="true"
                    className="my-2 w-6 shrink-0 bg-[repeating-linear-gradient(to_bottom,#fff5ef_0_4px,#e3cfc2_4px_6px)]"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className="mx-auto mt-1 h-3 rounded-full bg-sea-100" />
        </div>
      </div>
    </section>
  );
}
