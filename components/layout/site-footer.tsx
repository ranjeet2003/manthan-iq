import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Send, Smartphone } from "lucide-react";
import { footerNav, legalNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { Logo } from "@/components/shared/logo";
import { SocialLinks } from "@/components/shared/social-icons";
import { Button } from "@/components/ui/button";

const COPYRIGHT_YEAR = 2026;

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-navy-950 text-white">
      <svg
        aria-hidden="true"
        className="absolute -top-24 -right-32 -z-10 h-[520px] w-auto text-white/[0.035]"
        viewBox="0 0 200 200"
        fill="none"
      >
        {[96, 78, 60, 42, 24].map((r) => (
          <path
            key={r}
            d={`M${100 - r} 200V100a${r} ${r} 0 0 1 ${r * 2} 0V200`}
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* App / community strip */}
      <div className="border-b border-white/10">
        <div className="container-page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-xl font-bold text-white sm:text-2xl">
              पढ़ाई जारी रखें — कभी भी, कहीं भी
            </p>
            <p className="mt-1.5 text-[0.9375rem] text-white/60">
              Manthan IQ ऐप पर कक्षाएँ देखें और Telegram पर रोज़ के अपडेट पाएँ।
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="accent">
              <a href={siteConfig.app.playStore} target="_blank" rel="noopener noreferrer">
                <Smartphone aria-hidden="true" />
                Google Play पर ऐप
              </a>
            </Button>
            <Button asChild variant="outline-light">
              <a href={siteConfig.social.telegram} target="_blank" rel="noopener noreferrer">
                <Send aria-hidden="true" />
                Telegram से जुड़ें
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-12 py-14 lg:grid-cols-[1.3fr_2fr_1.2fr]">
        <div>
          <Logo inverted showTagline />
          <p className="mt-5 max-w-sm text-[0.9375rem] leading-[1.85] text-white/60">
            {siteConfig.shortDescription} सही मार्गदर्शन, सशक्त तैयारी और नियमित अभ्यास के साथ
            आपकी सफलता की नई दिशा।
          </p>
          <SocialLinks className="mt-6" />
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {footerNav.map((group) => (
            <div key={group.title}>
              <p className="text-sm font-bold text-saffron-400">{group.title}</p>
              <ul className="mt-4 grid gap-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[0.9375rem] text-white/65 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div>
          <p className="text-sm font-bold text-saffron-400">संपर्क</p>
          <ul className="mt-4 grid gap-3.5 text-[0.9375rem] text-white/65">
            <li className="flex gap-3">
              <Phone className="mt-1 size-4 shrink-0 text-white/40" aria-hidden="true" />
              <span>{siteConfig.contact.phone}</span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1 size-4 shrink-0 text-white/40" aria-hidden="true" />
              <span>{siteConfig.contact.email}</span>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-white/40" aria-hidden="true" />
              <span>{siteConfig.contact.address}</span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-1 size-4 shrink-0 text-white/40" aria-hidden="true" />
              <span>{siteConfig.contact.hours}</span>
            </li>
          </ul>
          <Link
            href="/contact"
            className="mt-5 inline-flex text-sm font-semibold text-saffron-400 underline-offset-4 hover:underline"
          >
            संदेश भेजें →
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-6 text-[0.8125rem] text-white/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {COPYRIGHT_YEAR} {siteConfig.name}. सर्वाधिकार सुरक्षित।
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
