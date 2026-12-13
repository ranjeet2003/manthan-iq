"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Megaphone, X } from "lucide-react";
import { announcements } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Rotating announcement strip. Dismissal lives in React state inside the root
 * layout, so it persists across client-side navigation without storage reads
 * (which would cause a layout shift on load).
 */
export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || announcements.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % announcements.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused]);

  if (dismissed) return null;
  const item = announcements[index];

  return (
    <div
      className="relative bg-navy-950 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container-page flex h-10 items-center justify-center gap-3 pr-12 text-[0.8125rem]">
        <Megaphone className="hidden size-4 shrink-0 text-saffron-400 sm:block" aria-hidden="true" />
        <p key={item.id} className="flex min-w-0 animate-[fade-up_400ms_ease-out] items-center gap-2.5">
          <span className="hidden shrink-0 rounded-full bg-saffron-500 px-2 py-0.5 text-[0.6875rem] font-bold text-navy-950 sm:inline">
            {item.label}
          </span>
          <Link
            href={item.href}
            className="group inline-flex min-w-0 items-center gap-1.5 font-medium text-white/90 hover:text-white"
          >
            <span className="truncate">{item.text}</span>
            <ArrowRight
              className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </p>
        <div className="ml-2 hidden items-center gap-1.5 md:flex" aria-hidden="true">
          {announcements.map((a, i) => (
            <span
              key={a.id}
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                i === index ? "w-4 bg-saffron-400" : "w-1 bg-white/30",
              )}
            />
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white sm:right-4"
        aria-label="घोषणा बंद करें"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
