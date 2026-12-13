"use client";

import { useLayoutEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, LogIn, Menu, Smartphone } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function MobileNav({ pathname }: { pathname: string | null }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useLayoutEffect(() => () => setOpen(false), []);

  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="grid size-10 place-items-center rounded-btn border border-line-strong bg-surface text-navy-900 transition-colors hover:bg-navy-50 xl:hidden"
          aria-label="मेनू खोलें"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
      </SheetTrigger>
      <SheetContent aria-describedby="mobile-nav-desc">
        <div className="flex h-header shrink-0 items-center border-b border-line px-5">
          <Logo onClick={close} />
          <SheetTitle className="sr-only">मुख्य मेनू</SheetTitle>
          <SheetDescription id="mobile-nav-desc" className="sr-only">
            साइट के सभी अनुभागों के लिंक
          </SheetDescription>
        </div>

        <nav aria-label="मोबाइल नेविगेशन" className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="grid gap-0.5">
            {mainNav.map((item) => {
              const base = item.href.split("?")[0];
              const active =
                !!pathname && (base === "/" ? pathname === "/" : pathname.startsWith(base));
              if (!item.children) {
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex h-12 items-center rounded-btn px-3 text-base font-semibold transition-colors",
                        active ? "bg-navy-50 text-navy-900" : "text-navy-800 hover:bg-paper",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }
              const isOpen = expanded === item.href;
              return (
                <li key={item.href}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpanded(isOpen ? null : item.href)}
                    className={cn(
                      "flex h-12 w-full items-center justify-between rounded-btn px-3 text-base font-semibold transition-colors",
                      active ? "bg-navy-50 text-navy-900" : "text-navy-800 hover:bg-paper",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn("size-5 text-muted transition-transform", isOpen && "rotate-180")}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <ul className="mt-1 mb-2 ml-3 grid gap-0.5 border-l-2 border-saffron-200 pl-3">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={close}
                            className="flex min-h-10 items-center rounded-btn px-3 text-[0.9375rem] text-navy-800 hover:bg-paper"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="grid shrink-0 gap-2.5 border-t border-line p-5">
          <Button asChild size="lg">
            <Link href="/courses" onClick={close}>
              कोर्स देखें
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <div className="grid grid-cols-2 gap-2.5">
            <Button asChild variant="outline">
              <Link href="/login" onClick={close}>
                <LogIn aria-hidden="true" />
                लॉगिन
              </Link>
            </Button>
            <Button asChild variant="outline">
              <a href={siteConfig.app.playStore} target="_blank" rel="noopener noreferrer">
                <Smartphone aria-hidden="true" />
                ऐप
              </a>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
