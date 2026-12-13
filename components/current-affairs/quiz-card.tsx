"use client";

import { useState } from "react";
import { CircleCheck, CircleX, RotateCcw } from "lucide-react";
import type { PracticeQuestion } from "@/lib/types";
import { cn } from "@/lib/utils";

const optionLabels = ["अ", "ब", "स", "द"];

/** Single MCQ with instant feedback — used for Quiz of the Day and article practice. */
export function QuizCard({
  question,
  title = "आज का प्रश्न",
  className,
  tone = "paper",
}: {
  question: PracticeQuestion;
  title?: string;
  className?: string;
  tone?: "paper" | "white";
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;
  const correct = selected === question.answerIndex;

  return (
    <div
      className={cn(
        "rounded-card border border-line p-5 sm:p-6",
        tone === "paper" ? "bg-paper" : "bg-surface",
        className,
      )}
    >
      <p className="text-xs font-bold text-saffron-700">{title}</p>
      <p className="mt-3 font-hindi text-[1.0625rem] leading-[1.7] font-semibold text-navy-900">
        {question.question}
      </p>
      <ul className="mt-4 grid gap-2">
        {question.options.map((option, i) => {
          const isAnswer = i === question.answerIndex;
          const isPicked = i === selected;
          return (
            <li key={option}>
              <button
                type="button"
                disabled={answered}
                aria-pressed={isPicked}
                onClick={() => setSelected(i)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-btn border px-3 py-2.5 text-left text-[0.9375rem] transition-colors",
                  !answered && "border-line-strong bg-surface hover:border-navy-700 hover:bg-navy-50",
                  answered && isAnswer && "border-success bg-success-soft text-success",
                  answered && isPicked && !isAnswer && "border-danger bg-danger-soft text-danger",
                  answered && !isAnswer && !isPicked && "border-line bg-surface opacity-60",
                )}
              >
                <span
                  className={cn(
                    "grid size-7 shrink-0 place-items-center rounded-full border text-xs font-bold",
                    answered && isAnswer
                      ? "border-success bg-success text-white"
                      : answered && isPicked
                        ? "border-danger bg-danger text-white"
                        : "border-line-strong text-muted",
                  )}
                >
                  {optionLabels[i] ?? i + 1}
                </span>
                <span className="flex-1 font-medium">{option}</span>
                {answered && isAnswer && <CircleCheck className="size-5 shrink-0" aria-hidden="true" />}
                {answered && isPicked && !isAnswer && <CircleX className="size-5 shrink-0" aria-hidden="true" />}
              </button>
            </li>
          );
        })}
      </ul>

      <div aria-live="polite">
        {answered && (
          <div className="mt-4 animate-[fade-up_300ms_ease-out]">
            <p className={cn("font-bold", correct ? "text-success" : "text-danger")}>
              {correct ? "बिल्कुल सही!" : "यह उत्तर सही नहीं है।"}
            </p>
            <p className="mt-1.5 text-sm leading-[1.8] text-muted">{question.explanation}</p>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline-offset-4 hover:underline"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              फिर से प्रयास करें
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
