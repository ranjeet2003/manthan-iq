import { Suspense } from "react";
import { AnnouncementBar } from "./announcement-bar";
import { BackToTop } from "./back-to-top";
import { SiteFooter } from "./site-footer";
import { HeaderView, SiteHeader } from "./site-header";

/** Header, footer and page frame of the main site. `/v1` has its own frame. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AnnouncementBar />
      <Suspense fallback={<HeaderView pathname={null} />}>
        <SiteHeader />
      </Suspense>
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  );
}
