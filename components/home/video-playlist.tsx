"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import type { Video } from "@/lib/types";
import { cn, formatDateHi } from "@/lib/utils";

const thumb = (id: string, size: "mqdefault" | "hqdefault" | "maxresdefault") =>
  `https://i.ytimg.com/vi/${id}/${size}.jpg`;

/**
 * Player with a list beside it. Only thumbnails load at first; YouTube's player
 * is added when a visitor presses play, which keeps the page fast.
 */
export function VideoPlaylist({ videos }: { videos: Video[] }) {
  const [current, setCurrent] = useState(videos[0]);
  const [playing, setPlaying] = useState(false);
  // Older or low-resolution uploads have no "maxresdefault" image.
  const [noLargeThumb, setNoLargeThumb] = useState<string | null>(null);
  const player = useRef<HTMLDivElement>(null);

  // Stop the video when Activity hides the route, so it never plays unseen.
  useLayoutEffect(() => () => setPlaying(false), []);

  const play = (video: Video) => {
    setCurrent(video);
    setPlaying(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    player.current?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-[1.7fr_1fr]">
      <div ref={player} className="min-w-0 scroll-mt-20 overflow-hidden rounded-panel border border-line bg-surface">
        <div className="relative aspect-video bg-navy-950">
          {playing ? (
            <iframe
              key={current.id}
              src={`https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1&rel=0`}
              title={`${current.topic}: ${current.title}`}
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => play(current)}
              aria-label={`वीडियो चलाएँ: ${current.topic}, ${current.title}`}
              className="group absolute inset-0 h-full w-full cursor-pointer"
            >
              <Image
                src={thumb(current.id, noLargeThumb === current.id ? "hqdefault" : "maxresdefault")}
                onError={() => setNoLargeThumb(current.id)}
                alt=""
                fill
                unoptimized
                className="object-cover"
              />
              <span className="absolute inset-0 grid place-items-center bg-navy-950/15 transition-colors group-hover:bg-navy-950/30">
                <span className="grid size-16 place-items-center rounded-full bg-white text-[#e02b2b] shadow-float transition-transform group-hover:scale-105 sm:size-20">
                  <Play className="ml-1 size-7 fill-current sm:size-9" aria-hidden="true" />
                </span>
              </span>
            </button>
          )}
        </div>
        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:p-6" aria-live="polite">
          <div className="min-w-0">
            <p className="text-sm font-bold text-saffron-700">{current.topic}</p>
            <h3 className="mt-1 text-lg leading-[1.5] font-bold text-navy-900 sm:text-xl">{current.title}</h3>
            <p className="mt-1 text-sm text-muted">{formatDateHi(current.date)}</p>
          </div>
          <a
            href={`https://www.youtube.com/watch?v=${current.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 text-sm font-semibold text-navy-900 underline-offset-4 hover:underline"
          >
            YouTube पर देखें
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">(नई विंडो में खुलेगा)</span>
          </a>
        </div>
      </div>

      {/* On large screens the list scrolls inside the player's height. */}
      <div className="min-w-0 overflow-hidden rounded-panel border border-line bg-surface lg:relative">
        <ul aria-label="वीडियो सूची" className="divide-y divide-line lg:absolute lg:inset-0 lg:overflow-y-auto">
          {videos.map((video, i) => {
            const active = video.id === current.id;
            return (
              <li key={video.id} className={cn(i >= 5 && "max-lg:hidden")}>
                <button
                  type="button"
                  onClick={() => play(video)}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "group flex w-full cursor-pointer items-center gap-4 p-3.5 text-left transition-colors focus-visible:-outline-offset-2",
                    active ? "bg-saffron-50" : "hover:bg-paper",
                  )}
                >
                  <span className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-[10px] bg-navy-900 sm:w-36">
                    <Image src={thumb(video.id, "mqdefault")} alt="" fill unoptimized className="object-cover" />
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="grid size-8 place-items-center rounded-full bg-navy-950/75 text-white transition-colors group-hover:bg-[#e02b2b]">
                        <Play className="ml-0.5 size-3.5 fill-current" aria-hidden="true" />
                      </span>
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="line-clamp-1 text-xs leading-[1.5] font-bold text-saffron-700">{video.topic}</span>
                    <span className="mt-0.5 line-clamp-2 text-[0.9375rem] leading-[1.5] font-semibold text-navy-900">
                      {video.title}
                    </span>
                    <span className="mt-0.5 block text-xs leading-[1.5] text-muted">
                      {active && playing ? "अभी चल रहा है" : formatDateHi(video.date)}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
