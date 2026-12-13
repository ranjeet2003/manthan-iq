"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { heroQuiz } from "@/data/home";
import { cn } from "@/lib/utils";

/**
 * A playable mini quiz on the hero's phone. The wrapper is its own container,
 * so every `cqw` below is a share of the phone's width and it keeps its
 * proportions at any size. Position and width come from the parent.
 */
export function PhoneQuiz({ className }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const total = heroQuiz.length;
  const finished = index === total;
  const answered = picked !== null;
  const { question, options, answerIndex } = heroQuiz[Math.min(index, total - 1)];

  const pick = (i: number) => {
    if (answered) return;
    setPicked(i);
    if (i === answerIndex) setScore((s) => s + 1);
  };
  const next = () => {
    if (!answered) return;
    setIndex((i) => i + 1);
    setPicked(null);
  };
  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
  };

  const mainButton =
    "flex h-[20cqw] w-full items-center justify-center gap-[3cqw] rounded-[5cqw] text-[8.2cqw] leading-none font-bold transition-colors";

  return (
    <section aria-label="अभ्यास प्रश्न" className={cn("@container", className)}>
      <div className="rounded-[14cqw] bg-navy-950 p-[3.5cqw] shadow-[0_0_0_1cqw_#3e6491,0_10cqw_20cqw_-3cqw_rgb(11_26_44/0.6)]">
        <div className="flex h-[188cqw] flex-col overflow-hidden rounded-[11cqw] bg-surface">
          <div className="bg-navy-900 px-[7cqw] pt-[4.5cqw] pb-[6.5cqw] text-white">
            <span aria-hidden="true" className="mx-auto block h-[3.5cqw] w-[26cqw] rounded-full bg-navy-950" />
            <p className="mt-[6cqw] flex items-baseline justify-between text-[8.6cqw] leading-none font-bold">
              अभ्यास प्रश्न
              <span className="text-[7cqw] font-semibold text-white/70">
                {Math.min(index + 1, total)}/{total}
              </span>
            </p>
            <span aria-hidden="true" className="mt-[5.5cqw] flex gap-[2.5cqw]">
              {heroQuiz.map((q, i) => (
                <span
                  key={q.question}
                  className={cn(
                    "h-[2.6cqw] flex-1 rounded-full transition-colors",
                    i < index || (i === index && answered) ? "bg-saffron-500" : "bg-white/25",
                  )}
                />
              ))}
            </span>
          </div>

          {finished ? (
            <div className="flex flex-1 flex-col items-center p-[7cqw] text-center" aria-live="polite">
              <p className="mt-auto text-[26cqw] leading-none font-extrabold text-navy-900">
                {score}/{total}
              </p>
              <p className="mt-[5cqw] text-[9cqw] leading-[1.4] font-bold text-navy-900">
                {score === total ? "शानदार!" : score >= total / 2 ? "बहुत बढ़िया!" : "अभ्यास जारी रखें!"}
              </p>
              <p className="mt-[1cqw] text-[7.2cqw] leading-[1.5] text-muted">
                {total} में से {score} उत्तर सही
              </p>
              <button
                type="button"
                onClick={restart}
                className="mt-auto flex min-h-[17cqw] items-center gap-[2.5cqw] text-[7.6cqw] leading-none font-semibold text-navy-900 underline-offset-4 hover:underline"
              >
                <RotateCcw className="size-[7.5cqw]" aria-hidden="true" />
                फिर से खेलें
              </button>
              <Link href="/test-series" className={cn(mainButton, "mt-[2cqw] bg-saffron-500 text-navy-950 hover:bg-saffron-400")}>
                और टेस्ट देखें
                <ArrowRight className="size-[8cqw]" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="flex flex-1 flex-col p-[7cqw]">
              <p aria-live="polite" className="text-[8.2cqw] leading-[1.42] font-bold text-navy-900">
                {question}
              </p>
              <ul className="mt-auto grid gap-[3.5cqw]">
                {options.map((option, i) => {
                  const right = answered && i === answerIndex;
                  const wrong = i === picked && i !== answerIndex;
                  return (
                    <li key={option}>
                      <button
                        type="button"
                        aria-disabled={answered}
                        aria-pressed={i === picked}
                        onClick={() => pick(i)}
                        className={cn(
                          "group flex h-[19.5cqw] w-full items-center gap-[4cqw] rounded-[4.5cqw] border px-[4.5cqw] text-left text-[7.5cqw] leading-none font-semibold whitespace-nowrap transition-colors",
                          !answered &&
                            "cursor-pointer border-line-strong text-navy-900 hover:border-saffron-500 hover:bg-saffron-50",
                          answered && "cursor-default",
                          right && "border-success bg-success-soft text-success",
                          wrong && "border-danger bg-danger-soft text-danger",
                          answered && !right && !wrong && "border-line text-muted",
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-[8.5cqw] shrink-0 place-items-center rounded-full border text-white",
                            !answered && "border-line-strong group-hover:border-saffron-500",
                            right && "border-success bg-success",
                            wrong && "border-danger bg-danger",
                            answered && !right && !wrong && "border-line",
                          )}
                        >
                          {right && <Check className="size-[6cqw]" strokeWidth={3.5} aria-hidden="true" />}
                          {wrong && <X className="size-[6cqw]" strokeWidth={3.5} aria-hidden="true" />}
                        </span>
                        {option}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <button
                type="button"
                aria-disabled={!answered}
                onClick={next}
                className={cn(
                  mainButton,
                  "mt-[5cqw]",
                  answered ? "cursor-pointer bg-navy-900 text-white hover:bg-navy-800" : "cursor-default bg-navy-50 text-muted",
                )}
              >
                {!answered ? "उत्तर चुनें" : index === total - 1 ? "नतीजा देखें" : "अगला प्रश्न"}
              </button>
              <span role="status" className="sr-only">
                {answered &&
                  (picked === answerIndex ? "सही उत्तर।" : `यह उत्तर सही नहीं है। सही उत्तर: ${options[answerIndex]}।`)}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
