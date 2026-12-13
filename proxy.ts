import { NextResponse, type NextRequest } from "next/server";
import { courses } from "@/data/courses";
import { articles } from "@/data/current-affairs";

/**
 * With Cache Components the prerendered shell streams first, so `notFound()`
 * inside a dynamic page can only produce a "soft 404" (200 + noindex).
 * This fast slug check returns a real 404 for unknown course/article URLs.
 */
const courseSlugs = new Set(courses.map((c) => c.slug));
const articleSlugs = new Set(articles.map((a) => a.slug));

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const known = section === "courses" ? courseSlugs : articleSlugs;
  if (slug && !known.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL("/__not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/courses/:slug", "/current-affairs/:slug"],
};
