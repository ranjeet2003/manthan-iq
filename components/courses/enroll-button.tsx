"use client";

import { useLayoutEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, Info, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/data/site";
import { startEnrollment } from "@/lib/integrations";
import { formatPrice } from "@/lib/utils";
import { Button, type ButtonProps } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface EnrollButtonProps extends Omit<ButtonProps, "onClick" | "children"> {
  courseSlug: string;
  courseTitle: string;
  salePrice: number;
  label?: string;
  /** Context for the counselling form, e.g. "course" or "test-series" */
  kind?: "course" | "test-series";
}

/**
 * Enrollment entry point. No payment backend exists yet, so this opens an
 * honest demo dialog (via lib/integrations) with real next steps instead of
 * pretending a purchase happened.
 */
export function EnrollButton({
  courseSlug,
  courseTitle,
  salePrice,
  label = "अभी नामांकन करें",
  kind = "course",
  ...buttonProps
}: EnrollButtonProps) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  // Close if the route is hidden by Activity during navigation.
  useLayoutEffect(() => () => setOpen(false), []);

  const handleClick = async () => {
    const result = await startEnrollment(courseSlug);
    setMessage(result.message);
    setOpen(true);
    if (result.demo) {
      toast("डेमो मोड", { description: "भुगतान सेवा अभी कनेक्ट नहीं है — कोई शुल्क नहीं लिया गया।" });
    }
  };

  const contactHref = `/contact?${new URLSearchParams({ [kind]: courseSlug }).toString()}`;

  return (
    <>
      <Button onClick={handleClick} {...buttonProps}>
        {label}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-saffron-50 px-2.5 py-1 text-xs font-bold text-saffron-800 ring-1 ring-saffron-200">
              <Info className="size-3.5" aria-hidden="true" />
              डेमो मोड
            </span>
            <DialogTitle>नामांकन जल्द ही ऑनलाइन</DialogTitle>
            <DialogDescription>{message}</DialogDescription>
          </DialogHeader>

          <div className="mt-5 rounded-card border border-line bg-paper p-4">
            <p className="text-xs font-semibold text-muted">चयनित</p>
            <p className="mt-1 font-semibold text-navy-900">{courseTitle}</p>
            <p className="mt-1 text-lg font-extrabold text-navy-900 tabular">{formatPrice(salePrice)}</p>
          </div>

          <p className="mt-4 text-sm leading-[1.8] text-muted">
            तब तक आप हमारी टीम से बात कर सकते हैं या मौजूदा Manthan IQ छात्र पोर्टल / ऐप पर उपलब्ध बैच देख
            सकते हैं।
          </p>

          <DialogFooter>
            <Button asChild variant="outline">
              <a href={siteConfig.app.studentPortal} target="_blank" rel="noopener noreferrer">
                छात्र पोर्टल
                <ExternalLink aria-hidden="true" />
              </a>
            </Button>
            <Button asChild>
              <Link href={contactHref} onClick={() => setOpen(false)}>
                <MessageCircle aria-hidden="true" />
                काउंसलर से बात करें
              </Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
