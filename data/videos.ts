import type { Video } from "@/lib/types";

/**
 * Channel behind youtube.com/@manthaniq. Its latest videos are read from
 * YouTube's public feed in lib/youtube.ts, so new uploads appear on their own.
 */
export const youtubeChannelId = "UCsEW4bf2tfCAV9i7sU0CoyA";

/**
 * Videos whose title contains any of these words stay off the website, so the
 * list keeps to study content. Remove a word to let those videos show.
 */
export const hiddenVideoWords = ["आंदोलन", "बहस", "postpone"];

/** Shown only when YouTube's feed can't be reached. Real videos, December 2026. */
export const fallbackVideos: Video[] = [
  { id: "mK1HRALaKvY", topic: "UPSC EPFO/APFC 2026", title: "PYQ DISCUSSION · TODAY 2025 PAPER DISCUSSION PART-2", date: "2026-12-13" },
  { id: "BIvv96Fnt7M", topic: "UPSC EPFO/APFC 2026", title: "महा मैराथन · PYQ DISCUSSION (2017 TO 2025)", date: "2026-12-12" },
  { id: "MFxouUap-Kc", topic: "UP RO/ARO 2026", title: "MOST IMPORTANT VIDEO · MUST WATCH", date: "2026-12-11" },
  { id: "mn92BWexHdM", topic: "UPPCS PRE 2026", title: "MICRO ANALYSIS (PART-02) · UP PCS के पेपर में RO/ARO 2026 की झलक", date: "2026-12-10" },
  { id: "JE8EINNORms", topic: "UP RO/ARO 2026 DIRECT HIT BATCH ( P+M )", title: "Orientation Class", date: "2026-12-10" },
  { id: "QcrPfLkZrks", topic: "UPSSSC 2026-27", title: "VDO, VPO, AMIN, ALL EXAM · FOUNDATION BATCH · Orientation Class", date: "2026-12-09" },
  { id: "tnZmRQ6IQVQ", topic: "UPPCS PRE 2026 ANSWER KEY", title: "GS PAPER 01", date: "2026-12-06" },
];
