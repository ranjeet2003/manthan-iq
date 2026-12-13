"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, LogIn } from "lucide-react";
import { mainNav } from "@/data/navigation";
import type { NavItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { MobileNav } from "./mobile-nav";

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  const base = href.split("?")[0];
  if (base === "/") return pathname === "/";
  return pathname === base || pathname.startsWith(`${base}/`);
}

/** Reads the current path; rendered inside <Suspense> in the root layout. */
export function SiteHeader() {
  const pathname = usePathname();
  return <HeaderView pathname={pathname} />;
}

export function HeaderView({ pathname }: { pathname: string | null }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-line bg-paper/92 shadow-[0_1px_0_rgb(20_43_69/0.02),0_8px_24px_-16px_rgb(20_43_69/0.25)] backdrop-blur-md"
          : "border-transparent bg-paper",
      )}
    >
      <div className="container-page flex h-header items-center justify-between gap-4">
        <Logo />

        <nav aria-label="मुख्य नेविगेशन" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) =>
              item.children ? (
                <DropdownItem key={item.href} item={item} active={isActive(pathname, item.href)} />
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-10 items-center rounded-btn px-3 text-[0.9375rem] font-semibold transition-colors",
                      isActive(pathname, item.href)
                        ? "text-navy-900 after:absolute after:inset-x-3 after:-bottom-[9px] after:h-0.5 after:rounded-full after:bg-saffron-500"
                        : "text-navy-800/80 hover:bg-navy-50 hover:text-navy-900",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href="/login">
              <LogIn aria-hidden="true" />
              लॉगिन
            </Link>
          </Button>
          <Button asChild size="sm" className="hidden h-10 px-4 md:inline-flex">
            <Link href="/courses">
              कोर्स देखें
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <MobileNav pathname={pathname} />
        </div>
      </div>
    </header>
  );
}

function DropdownItem({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<number | null>(null);
  const panelId = `nav-panel-${item.href.replace(/\W/g, "")}`;

  // Close when Activity hides the route, so it never reappears open.
  useLayoutEffect(() => () => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  // True while a mouse pointer is over the item. Hover opens the panel, so a
  // mouse click must not toggle it shut again; touch and keyboard still toggle.
  const hovering = useRef(false);

  const openNow = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };

  const children = item.children ?? [];
  const wide = children.length > 6;

  return (
    <li
      ref={ref}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = true;
        openNow();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = false;
        closeSoon();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => (hovering.current ? openNow() : setOpen((o) => !o))}
        className={cn(
          "relative inline-flex h-10 items-center gap-1 rounded-btn px-3 text-[0.9375rem] font-semibold transition-colors",
          active || open ? "text-navy-900" : "text-navy-800/80 hover:text-navy-900",
          open && "bg-navy-50",
          active &&
            "after:absolute after:inset-x-3 after:-bottom-[9px] after:h-0.5 after:rounded-full after:bg-saffron-500",
        )}
      >
        {item.label}
        <ChevronDown
          className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute top-full left-1/2 z-50 -translate-x-1/2 pt-3"
      >
        <div
          className={cn(
            "animate-[fade-up_180ms_ease-out] rounded-panel border border-line bg-surface p-2.5 shadow-lift",
            wide ? "w-[540px]" : "w-[320px]",
          )}
        >
          <ul className={cn("grid gap-0.5", wide && "grid-cols-2")}>
            {children.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={() => setOpen(false)}
                  className="group flex flex-col rounded-btn px-3.5 py-2.5 transition-colors hover:bg-paper"
                >
                  <span className="flex items-center gap-1.5 text-[0.9375rem] font-semibold text-navy-900">
                    {child.label}
                    <ArrowRight
                      className="size-3.5 -translate-x-1 text-saffron-600 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </span>
                  {child.description && (
                    <span className="mt-0.5 text-[0.8125rem] text-muted">{child.description}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-2 border-t border-line px-3.5 pt-2.5 pb-1">
            <Link
              href={item.href}
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-700 hover:text-saffron-800"
            >
              {item.label} — सभी देखें
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}
