import * as React from "react";
import { cn } from "@/lib/utils";

const fieldBase =
  "w-full rounded-btn border border-line-strong bg-surface px-3.5 text-[0.9375rem] text-ink placeholder:text-faint transition-[border-color,box-shadow] outline-none hover:border-navy-200 focus-visible:border-navy-700 focus-visible:ring-4 focus-visible:ring-navy-100 focus-visible:outline-none aria-invalid:border-danger aria-invalid:ring-danger-soft disabled:cursor-not-allowed disabled:opacity-60";

function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(fieldBase, "h-11", className)}
      {...props}
    />
  );
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldBase, "min-h-32 resize-y py-3 leading-relaxed", className)}
      {...props}
    />
  );
}

function NativeSelect({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        data-slot="select"
        className={cn(
          fieldBase,
          "h-11 cursor-pointer appearance-none pr-10",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn("text-sm font-semibold text-navy-900", className)}
      {...props}
    />
  );
}

export { Input, Textarea, NativeSelect, Label };
