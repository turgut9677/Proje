import type { MetadataRoute } from "next";
import { getContentHref } from "@/lib/content";
import { getPublishedContent } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/ders-icerikleri", "/videolar", "/materyaller", "/hakkimda", "/iletisim"];
  const pages = paths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: "weekly" as const,
  }));
  const contentPages = getPublishedContent().map((item) => ({
    url: new URL(getContentHref(item), siteUrl).toString(),
    lastModified: item.publishedAt ? new Date(item.publishedAt) : undefined,
    changeFrequency: "monthly" as const,
  }));
  return [...pages, ...contentPages];
}
