"use client";

import { Share2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

/** Uses the native share sheet where available, otherwise copies the link. */
export function ShareButton({ title, className, label = "शेयर करें" }: { title: string; className?: string; label?: string }) {
  const onShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (err) {
        if ((err as DOMException)?.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast.success("लिंक कॉपी हो गया", { description: "अब आप इसे कहीं भी साझा कर सकते हैं।" });
    } catch {
      toast.error("लिंक कॉपी नहीं हो सका", { description: url });
    }
  };

  return (
    <button
      type="button"
      onClick={onShare}
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline-offset-4 hover:underline",
        className,
      )}
    >
      <Share2 className="size-4" aria-hidden="true" />
      {label}
    </button>
  );
}
