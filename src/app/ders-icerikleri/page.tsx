import type { Metadata } from "next";
import { ContentExplorer } from "@/components/content-explorer";
import { getPublishedContent } from "@/lib/content";

export const metadata: Metadata = { title: "Ders içerikleri" };

export default function LessonsPage() {
  const items = getPublishedContent({ type: "Ders" });
  return (
    <section className="page-section">
      <div className="container">
        <div className="page-hero">
          <span className="eyebrow"><span className="eyebrow-dot" /> DERS KÜTÜPHANESİ</span>
          <h1>Konuları keşfet,<br /><span>anlamı derinleştir.</span></h1>
          <p>Sınıfına ve ünitelere göre hazırlanmış Din Kültürü ve Ahlak Bilgisi konu anlatımları.</p>
        </div>
        <ContentExplorer items={items} typeLabel="Ders anlatımları" />
      </div>
    </section>
  );
}
