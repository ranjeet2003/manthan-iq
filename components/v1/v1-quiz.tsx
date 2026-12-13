"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import type { PracticeQuestion } from "@/lib/types";
import { cn } from "@/lib/utils";

/** One multiple-choice question, answered by filling an OMR-style bubble. */
export function V1Quiz({ question }: { question: PracticeQuestion }) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const correct = picked === question.answerIndex;

  return (
    <div>
      <p className="text-2xl leading-[1.4] font-bold text-sea-900">{question.question}</p>
      <ul className="mt-6 grid gap-2.5">
        {question.options.map((option, i) => {
          const isAnswer = answered && i === question.answerIndex;
          const isWrongPick = i === picked && !correct;
          return (
            <li key={option}>
              <button
                type="button"
                disabled={answered}
                aria-pressed={i === picked}
                onClick={() => setPicked(i)}
                className={cn(
                  "group flex min-h-14 w-full items-center gap-3.5 rounded-2xl border-2 px-4 text-left text-lg leading-tight font-semibold transition-colors",
                  !answered && "border-line bg-white hover:border-sea-600",
                  isAnswer && "border-success bg-success-soft text-success",
                  isWrongPick && "border-danger bg-danger-soft text-danger",
                  answered && !isAnswer && !isWrongPick && "border-line bg-white text-muted",
                )}
              >
                <span
                  className={cn(
                    "grid size-6 shrink-0 place-items-center rounded-full border-2 text-white",
                    !answered && "border-sea-400 group-hover:bg-sea-100",
                    isAnswer && "border-success bg-success",
                    isWrongPick && "border-danger bg-danger",
                    answered && !isAnswer && !isWrongPick && "border-line-strong",
                  )}
                >
                  {isAnswer && <Check className="size-4" strokeWidth={3} aria-label="सही उत्तर" />}
                  {isWrongPick && <X className="size-4" strokeWidth={3} aria-label="आपका उत्तर, ग़लत" />}
                </span>
                {option}
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite">
        {answered && (
          <div className="mt-5">
            <p className="text-lg font-bold">{correct ? "बिल्कुल सही!" : "यह उत्तर सही नहीं है।"}</p>
            <p className="mt-1 text-base leading-[1.65] text-muted">{question.explanation}</p>
            <button
              type="button"
              onClick={() => setPicked(null)}
              className="mt-1 inline-flex min-h-11 items-center font-bold text-sea-700 underline underline-offset-4"
            >
              फिर से प्रयास करें
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
