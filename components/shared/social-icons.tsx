import { Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

/** Lucide v1 ships no brand marks, so minimal inline glyphs are used here. */
export function YoutubeGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8ZM10 15.1V8.9l5.2 3.1L10 15.1Z" />
    </svg>
  );
}

export function FacebookGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" />
    </svg>
  );
}

export const socialLinks = [
  { label: "YouTube", href: siteConfig.social.youtube, Icon: YoutubeGlyph },
  {
    label: "Telegram",
    href: siteConfig.social.telegram,
    Icon: ({ className }: { className?: string }) => (
      <Send className={className} aria-hidden="true" />
    ),
  },
  { label: "Facebook", href: siteConfig.social.facebook, Icon: FacebookGlyph },
];

export function SocialLinks({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {socialLinks.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Manthan IQ ${label} (नई विंडो में खुलेगा)`}
            className={cn(
              "grid size-10 place-items-center rounded-full border transition-colors",
              tone === "dark"
                ? "border-white/15 text-white/75 hover:border-saffron-500 hover:bg-saffron-500 hover:text-navy-950"
                : "border-line-strong text-navy-800 hover:border-navy-900 hover:bg-navy-900 hover:text-white",
            )}
          >
            <Icon className="size-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
