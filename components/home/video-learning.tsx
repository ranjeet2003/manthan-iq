import { platformHighlights, siteConfig } from "@/data/site";
import { getLatestVideos } from "@/lib/youtube";
import { SectionHeading } from "@/components/shared/section-heading";
import { YoutubeGlyph } from "@/components/shared/social-icons";
import { Button } from "@/components/ui/button";
import { VideoPlaylist } from "./video-playlist";

/** Latest videos from the Manthan IQ YouTube channel, playable on the page. */
export async function VideoLearning() {
  const videos = (await getLatestVideos()).slice(0, 8);

  return (
    <section id="videos" className="section scroll-mt-16 border-t border-line bg-paper-deep">
      <div className="container-page">
        <SectionHeading
          eyebrow="YouTube पर निःशुल्क कक्षाएँ"
          title={`${platformHighlights[0].value} विद्यार्थियों की लर्निंग कम्युनिटी से जुड़ें`}
          description="अवधारणा-आधारित वीडियो कक्षाएँ, PYQ चर्चा और करंट अफ़ेयर्स — Manthan IQ के YouTube चैनल पर निःशुल्क।"
          action={
            <Button asChild variant="primary">
              <a href={`${siteConfig.social.youtube}/videos`} target="_blank" rel="noopener noreferrer">
                <YoutubeGlyph className="size-5 text-[#ff4e45]" />
                सभी वीडियो देखें
              </a>
            </Button>
          }
        />
        <VideoPlaylist videos={videos} />
      </div>
    </section>
  );
}
