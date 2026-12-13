import Link from "next/link";
import { ArrowRight, BookOpenText, Home, Newspaper } from "lucide-react";
import { SiteChrome } from "@/components/layout/site-chrome";
import { Button } from "@/components/ui/button";

// Rendered directly in the root layout, so it brings its own header and footer.
export default function NotFound() {
  return (
    <SiteChrome>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="bg-ruled absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="container-page flex flex-col items-center py-24 text-center sm:py-32">
          <p className="font-display text-[5rem] leading-none font-bold text-saffron-500 sm:text-[7rem]">४०४</p>
          <h1 className="mt-4 font-display text-[1.8rem] font-bold text-navy-900 sm:text-[2.3rem]">यह पेज नहीं मिला</h1>
          <p className="mt-3 max-w-md leading-[1.8] text-muted">
            हो सकता है लिंक बदल गया हो या पेज हटा दिया गया हो। नीचे दिए विकल्पों से अपनी तैयारी जारी रखें।
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/">
                <Home aria-hidden="true" />
                होम पेज
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/courses">
                कोर्स देखें
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <li>
              <Link href="/current-affairs" className="inline-flex items-center gap-1.5 font-semibold text-navy-800 hover:underline">
                <Newspaper className="size-4" aria-hidden="true" />
                करंट अफ़ेयर्स
              </Link>
            </li>
            <li>
              <Link href="/study-material" className="inline-flex items-center gap-1.5 font-semibold text-navy-800 hover:underline">
                <BookOpenText className="size-4" aria-hidden="true" />
                अध्ययन सामग्री
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </SiteChrome>
  );
}
