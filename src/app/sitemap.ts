import type { MetadataRoute } from "next";
import { getContentHref } from "@/lib/content";
import { listContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const paths = ["/", "/ders-icerikleri", "/videolar", "/materyaller", "/hakkimda", "/iletisim"];
  const pages = paths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: "weekly" as const,
  }));
  const contentPages = (await listContent({ publishedOnly: true })).map((item) => ({
    url: new URL(getContentHref(item), siteUrl).toString(),
    lastModified: item.publishedAt ? new Date(item.publishedAt) : undefined,
    changeFrequency: "monthly" as const,
  }));
  return [...pages, ...contentPages];
}
