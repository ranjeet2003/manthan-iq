"use client";

import { useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

type Serialized = Record<string, string | undefined>;

/**
 * Keeps explorer filters in sync with the URL query string.
 *
 * - Initial state is parsed from the URL (so `/courses?exam=uppcs` deep-links work).
 * - Filter changes update the URL via `history.replaceState` (shareable, no reload,
 *   no scroll jump). Next.js keeps `useSearchParams` in sync with it.
 * - External navigation to the same page with new params (e.g. a header link)
 *   re-applies the filters, while our own writes are ignored — so typing in a
 *   search box never remounts the explorer.
 *
 * Must be rendered inside <Suspense> (it reads search params).
 */
export function useUrlFilters<T extends object>(
  parse: (params: URLSearchParams) => T,
  serialize: (filters: T) => Serialized,
) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const key = searchParams.toString();

  const [filters, setFilters] = useState<T>(() => parse(new URLSearchParams(key)));
  const [prevKey, setPrevKey] = useState(key);
  const [writtenKey, setWrittenKey] = useState<string | null>(null);

  // Adjust state during render when the URL changes externally.
  if (key !== prevKey) {
    setPrevKey(key);
    if (key !== writtenKey) setFilters(parse(new URLSearchParams(key)));
  }

  const update = (patch: Partial<T>) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(serialize(next))) {
      if (v) params.set(k, v);
    }
    const qs = params.toString();
    setWrittenKey(qs);
    window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
  };

  return [filters, update] as const;
}
