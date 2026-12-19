import type { Metadata } from "next";
import { ContentExplorer } from "@/components/content-explorer";
import { listContent } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "İçerik ara" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const items = await listContent({ publishedOnly: true });
  return <section className="page-section"><div className="container"><div className="page-hero page-hero-search"><span className="eyebrow"><span className="eyebrow-dot" /> ARAMA</span><h1>Merak ettiğin<br /><span>her şeyi bul.</span></h1><p>Dersler, videolar ve dijital kaynaklar arasında ara.</p></div><ContentExplorer items={items} initialQuery={q} typeLabel="Arama sonuçları" /></div></section>;
}
