"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { LogoMark } from "@/components/shared/logo";
import { btn } from "./ui";
import { cn } from "@/lib/utils";

const links = [
  { label: "कोर्स", href: "/courses" },
  { label: "टेस्ट सीरीज़", href: "/test-series" },
  { label: "करंट अफ़ेयर्स", href: "/current-affairs" },
  { label: "अध्ययन सामग्री", href: "/study-material" },
  { label: "हमारे बारे में", href: "/about" },
  { label: "संपर्क", href: "/contact" },
];

/** Floating bar that stays over the hero sky and follows the scroll. */
export function V1Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // Close when Activity hides the route, so it never reappears open.
  useLayoutEffect(() => () => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-3 z-40 mx-5 rounded-[20px] bg-white shadow-[0_6px_28px_-8px_rgb(4_38_43/0.28)]">
      <div className="flex h-header items-center justify-between gap-4 pr-2.5 pl-2">
        <Link href="/v1" aria-label="मंथन The Manthan — होम" className="shrink-0 rounded-xl" onClick={close}>
          <LogoMark className="h-11" />
        </Link>

        <nav aria-label="मुख्य नेविगेशन" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-[1.0625rem] font-semibold">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="optical inline-flex h-11 items-center rounded-full px-3.5 leading-none transition-colors hover:bg-sea-50 hover:text-sea-700"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/login"
            className="optical hidden h-11 items-center rounded-full px-4 text-[1.0625rem] leading-none font-semibold transition-colors hover:bg-sea-50 hover:text-sea-700 sm:inline-flex"
          >
            लॉगिन
          </Link>
          <Link href="/courses" className={cn(btn.coral, "min-h-11 px-5")}>
            कोर्स देखें
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="v1-menu"
            aria-label={open ? "मेनू बंद करें" : "मेनू खोलें"}
            onClick={() => setOpen((o) => !o)}
            className="grid size-11 place-items-center rounded-full lg:hidden"
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="v1-menu"
        aria-label="मोबाइल नेविगेशन"
        hidden={!open}
        className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-line px-3 py-2 lg:hidden"
      >
        <ul>
          {[...links, { label: "लॉगिन", href: "/login" }].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={close}
                className="flex min-h-12 items-center rounded-xl px-3 text-lg font-semibold hover:bg-sea-50"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
