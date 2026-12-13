import { ArrowUpRight, Clock } from "lucide-react";
import { videos } from "@/data/videos";
import { platformHighlights, siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { Thumbnail } from "@/components/shared/thumbnail";
import { YoutubeGlyph } from "@/components/shared/social-icons";
import { Button } from "@/components/ui/button";

/**
 * YouTube learning showcase. Sample titles and generated thumbnails; every card
 * opens the official channel until real video IDs are added to data/videos.ts.
 */
export function VideoLearning() {
  const [featured, ...rest] = videos;
  const channel = siteConfig.social.youtube;

  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="YouTube पर निःशुल्क कक्षाएँ"
          title={`${platformHighlights[0].value} विद्यार्थियों की लर्निंग कम्युनिटी से जुड़ें`}
          description="अवधारणा-आधारित वीडियो कक्षाएँ, PYQ चर्चा और करंट अफ़ेयर्स — Manthan IQ के YouTube चैनल पर निःशुल्क।"
          action={
            <Button asChild variant="primary">
              <a href={channel} target="_blank" rel="noopener noreferrer">
                <YoutubeGlyph className="size-5 text-[#ff4e45]" />
                चैनल देखें
              </a>
            </Button>
          }
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <a
            href={channel}
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-panel border border-line bg-surface"
          >
            <Thumbnail
              variant="video"
              size="lg"
              theme={featured.theme}
              icon={featured.icon}
              label={featured.topic}
              title={featured.title}
            />
            <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="text-xs font-bold text-saffron-700">{featured.topic}</p>
                <p className="mt-1.5 font-display text-lg leading-[1.55] font-bold text-navy-900 group-hover:text-navy-700 sm:text-xl">
                  {featured.title}
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                  <Clock className="size-4" aria-hidden="true" />
                  {featured.duration}
                  <span className="sr-only">(YouTube पर नई विंडो में खुलेगा)</span>
                </p>
              </div>
              <ArrowUpRight className="size-5 shrink-0 text-faint group-hover:text-navy-900" aria-hidden="true" />
            </div>
          </a>

          <ul className="grid content-start gap-3">
            {rest.map((video) => (
              <li key={video.id}>
                <a
                  href={channel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-card border border-line bg-surface p-3 transition-colors hover:border-navy-200"
                >
                  <span className="block w-36 shrink-0 overflow-hidden rounded-[10px] sm:w-44">
                    <Thumbnail
                      variant="video"
                      theme={video.theme}
                      icon={video.icon}
                      label={video.topic}
                      title={video.title}
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold text-saffron-700">{video.topic}</span>
                    <span className="mt-1 line-clamp-2 block text-[0.9375rem] leading-[1.6] font-semibold text-navy-900 group-hover:text-navy-700">
                      {video.title}
                    </span>
                    <span className="mt-1 flex items-center gap-1 text-xs text-muted">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {video.duration}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-5 text-xs text-faint">
          नोट: वीडियो शीर्षक व थंबनेल नमूना हैं; सभी लिंक Manthan IQ के आधिकारिक YouTube चैनल पर खुलते हैं।
        </p>
      </div>
    </section>
  );
}
