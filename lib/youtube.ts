import { cacheLife } from "next/cache";
import { fallbackVideos, hiddenVideoWords, youtubeChannelId } from "@/data/videos";
import type { Video } from "@/lib/types";

const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${youtubeChannelId}`;
const MIN_VIDEOS = 5;

const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", "#39": "'" };
const decode = (text: string) => text.replace(/&(amp|lt|gt|quot|apos|#39);/g, (_, name) => entities[name]);

/** "UPPCS PRE 2026 || MICRO ANALYSIS || Manthan IQ" → topic + title, without the channel name. */
function splitTitle(raw: string) {
  const parts = raw
    .split(/\|+/)
    .map((part) => part.replace(/\s+/g, " ").trim())
    .filter((part) => part && part.toLowerCase() !== "manthan iq");
  return parts.length > 1
    ? { topic: parts[0], title: parts.slice(1).join(" · ") }
    : { topic: "Manthan IQ", title: parts[0] ?? raw };
}

function parseFeed(xml: string): Video[] {
  return xml
    .split("<entry>")
    .slice(1)
    .flatMap((entry) => {
      const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
      const raw = entry.match(/<title>([^<]*)<\/title>/)?.[1];
      const date = entry.match(/<published>(\d{4}-\d{2}-\d{2})/)?.[1];
      if (!id || !raw || !date || entry.includes("youtube.com/shorts/")) return [];
      const title = decode(raw);
      const hidden = hiddenVideoWords.some((word) => title.toLowerCase().includes(word.toLowerCase()));
      return hidden ? [] : [{ id, date, ...splitTitle(title) }];
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

/**
 * Latest study videos from the channel, refreshed about once an hour.
 * YouTube's feed lists the 15 newest uploads. If it fails, or too few study
 * videos are left, a saved list is used and the feed is tried again soon.
 */
export async function getLatestVideos(): Promise<Video[]> {
  "use cache";
  let videos: Video[] = [];
  try {
    const res = await fetch(FEED_URL, { signal: AbortSignal.timeout(8000) });
    if (res.ok) videos = parseFeed(await res.text());
  } catch {
    // Offline or timed out: fall through to the saved list.
  }
  if (videos.length >= MIN_VIDEOS) {
    cacheLife("hours");
    return videos;
  }
  cacheLife("minutes");
  const seen = new Set(videos.map((v) => v.id));
  return [...videos, ...fallbackVideos.filter((v) => !seen.has(v.id))];
}

export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
