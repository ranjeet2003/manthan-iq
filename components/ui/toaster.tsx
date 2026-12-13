"use client";

import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      position="bottom-center"
      closeButton
      toastOptions={{
        classNames: {
          toast:
            "!rounded-card !border !border-line !bg-surface !text-ink !shadow-float !font-sans",
          title: "!font-semibold !text-navy-900",
          description: "!text-muted",
          actionButton: "!bg-navy-900 !text-white",
        },
      }}
    />
  );
}
