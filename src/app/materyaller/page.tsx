import type { Metadata } from "next";
import { ContentExplorer } from "@/components/content-explorer";
import { listContent } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "PDF ve dijital kaynaklar" };

export default async function ResourcesPage() {
  const items = (await listContent({ publishedOnly: true })).filter((item) => item.type !== "Ders" && item.type !== "Video");
  return (
    <section className="page-section">
      <div className="container">
        <div className="page-hero page-hero-resources">
          <span className="eyebrow"><span className="eyebrow-dot" /> ÜCRETSİZ EĞİTİM KAYNAKLARI</span>
          <h1>Öğrenmeni destekleyen<br /><span>her şey, tek yerde.</span></h1>
          <p>PDF ders notları, sunumlar ve çalışma kâğıtları. İndir, çalış, yeniden keşfet.</p>
        </div>
        <ContentExplorer items={items} typeLabel="Dijital kaynaklar" />
      </div>
    </section>
  );
}
