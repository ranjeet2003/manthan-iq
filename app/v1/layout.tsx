import type { Viewport } from "next";
import Link from "next/link";
import { Anek_Devanagari } from "next/font/google";
import { Clock, Mail, MapPin, Phone, Send, Smartphone } from "lucide-react";
import { footerNav, legalNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { LogoMark } from "@/components/shared/logo";
import { SocialLinks } from "@/components/shared/social-icons";
import { btn } from "@/components/v1/ui";
import { V1Header } from "@/components/v1/v1-header";

const anek = Anek_Devanagari({
  subsets: ["devanagari", "latin"],
  variable: "--font-anek",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#fff5ef" };

const COPYRIGHT_YEAR = 2026;

const contact = [
  { Icon: Phone, value: siteConfig.contact.phone },
  { Icon: Mail, value: siteConfig.contact.email },
  { Icon: MapPin, value: siteConfig.contact.address },
  { Icon: Clock, value: siteConfig.contact.hours },
];

export default function V1Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${anek.variable} theme-v1 flex flex-1 flex-col`}>
      <V1Header />
      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="relative -mt-0.5 bg-sea-950 text-white">
        <div className="container-page pt-6 pb-8">
          <div className="flex flex-col gap-6 pb-12 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-lg leading-[1.5] text-sea-100">
              <strong className="block text-[1.75rem] leading-[1.3] font-extrabold text-white">
                पढ़ाई जारी रखें — कभी भी, कहीं भी
              </strong>
              Manthan IQ ऐप पर कक्षाएँ देखें और Telegram पर रोज़ के अपडेट पाएँ।
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={siteConfig.app.playStore} target="_blank" rel="noopener noreferrer" className={btn.light}>
                <Smartphone aria-hidden="true" />
                Google Play पर ऐप
              </a>
              <a href={siteConfig.social.telegram} target="_blank" rel="noopener noreferrer" className={btn.outlineLight}>
                <Send aria-hidden="true" />
                Telegram से जुड़ें
              </a>
            </div>
          </div>

          <div className="grid gap-x-10 gap-y-12 border-t border-white/15 pt-12 lg:grid-cols-[4fr_6fr_3fr]">
            <div>
              <LogoMark framed className="h-20" />
              <p className="mt-5 text-lg leading-[1.5] font-semibold">{siteConfig.tagline}</p>
              <p className="mt-1 max-w-[26em] text-base leading-[1.65] text-sea-200">{siteConfig.shortDescription}</p>
              <SocialLinks className="mt-5" />
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
              {footerNav.map((group) => (
                <div key={group.title}>
                  <h2 className="text-lg leading-[1.4] font-bold">{group.title}</h2>
                  <ul className="mt-2">
                    {group.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          className="inline-flex min-h-10 items-center text-base leading-[1.4] text-sea-200 hover:text-white hover:underline hover:underline-offset-4"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div>
              <h2 className="text-lg leading-[1.4] font-bold">संपर्क</h2>
              <ul className="mt-3 grid gap-3 text-base leading-[1.5] text-sea-200">
                {contact.map(({ Icon, value }) => (
                  <li key={value} className="flex gap-3">
                    <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                    {value}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="mt-2 inline-flex min-h-11 items-center text-base font-bold underline underline-offset-4"
              >
                संदेश भेजें
              </Link>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-5 text-[0.9375rem] text-sea-200 md:flex-row md:items-center md:justify-between">
            <p>
              © {COPYRIGHT_YEAR} {siteConfig.name}. सर्वाधिकार सुरक्षित।
            </p>
            <ul className="flex flex-wrap gap-x-6">
              {legalNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
