import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  /** Optional absolute or relative image URL; defaults to the generated OG image. */
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  keywords?: string[];
}

/**
 * Builds consistent metadata (canonical, Open Graph, Twitter) for a page.
 * Root layout supplies metadataBase, so relative paths resolve correctly.
 */
export function buildMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  keywords,
}: PageMetaInput): Metadata {
  // Always set images explicitly: a child segment that defines `openGraph`
  // without images would otherwise drop the inherited opengraph-image.
  const images = [
    image
      ? { url: image }
      : {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — हिंदी माध्यम में प्रतियोगी परीक्षा की तैयारी`,
        },
  ];
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: images.map((i) => i.url),
    },
  };
}

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
