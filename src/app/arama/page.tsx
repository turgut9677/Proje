import type { Metadata } from "next";
import { ContentExplorer } from "@/components/content-explorer";
import { getPublishedContent } from "@/lib/content";

export const metadata: Metadata = { title: "İçerik ara" };

export default function SearchPage() {
  const items = getPublishedContent();
  return <section className="page-section"><div className="container"><div className="page-hero page-hero-search"><span className="eyebrow"><span className="eyebrow-dot" /> ARAMA</span><h1>Merak ettiğin<br /><span>her şeyi bul.</span></h1><p>Dersler, videolar ve dijital kaynaklar arasında ara.</p></div><ContentExplorer items={items} typeLabel="Arama sonuçları" /></div></section>;
}
