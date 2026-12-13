import type { Metadata } from "next";
import { ExternalLink, MonitorPlay, NotebookPen, Smartphone, Trophy } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { LoginForm } from "@/components/contact/login-form";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "छात्र पोर्टल लॉगिन",
    description: "Manthan IQ छात्र पोर्टल में लॉगिन करें — अपनी कक्षाएँ, नोट्स और टेस्ट एक जगह देखें।",
    path: "/login",
  }),
  robots: { index: false, follow: true },
};

const perks = [
  { icon: MonitorPlay, text: "लाइव व रिकॉर्डेड कक्षाएँ" },
  { icon: NotebookPen, text: "नोट्स और अध्ययन सामग्री" },
  { icon: Trophy, text: "टेस्ट, रैंक और प्रदर्शन रिपोर्ट" },
];

export default function LoginPage() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="bg-ruled absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-page py-10 sm:py-14">
        <Breadcrumbs items={[{ label: "छात्र पोर्टल" }]} />
        <div className="mx-auto mt-8 grid max-w-5xl overflow-hidden rounded-panel border border-line bg-surface shadow-lift lg:grid-cols-[1fr_1.05fr]">
          <div className="relative isolate overflow-hidden bg-navy-900 p-8 text-white sm:p-10">
            <svg aria-hidden="true" className="absolute -right-16 -bottom-24 -z-10 h-[360px] w-auto text-white/[0.06]" viewBox="0 0 200 200" fill="none">
              {[96, 78, 60, 42].map((r) => (
                <path key={r} d={`M${100 - r} 200V100a${r} ${r} 0 0 1 ${r * 2} 0V200`} stroke="currentColor" strokeWidth="1.2" />
              ))}
            </svg>
            <p className="text-xs font-bold text-saffron-400">छात्र पोर्टल</p>
            <h1 className="mt-3 font-display text-[1.9rem] leading-[1.4] font-bold text-white">
              आपकी तैयारी, एक ही डैशबोर्ड पर
            </h1>
            <ul className="mt-7 grid gap-3.5">
              {perks.map(({ icon: PIcon, text }) => (
                <li key={text} className="flex items-center gap-3 text-white/80">
                  <span className="grid size-9 place-items-center rounded-full bg-white/10 text-saffron-400">
                    <PIcon className="size-[18px]" aria-hidden="true" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="text-sm text-white/65">पहले से नामांकित हैं? मौजूदा प्लेटफ़ॉर्म पर जाएँ:</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild variant="accent" size="sm">
                  <a href={siteConfig.app.studentPortal} target="_blank" rel="noopener noreferrer">
                    मौजूदा छात्र पोर्टल
                    <ExternalLink aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="outline-light" size="sm">
                  <a href={siteConfig.app.playStore} target="_blank" rel="noopener noreferrer">
                    <Smartphone aria-hidden="true" />
                    Android ऐप
                  </a>
                </Button>
              </div>
            </div>
          </div>
          <div className="p-8 sm:p-10">
            <LoginForm />
          </div>
        </div>
      </div>
    </section>
  );
}
