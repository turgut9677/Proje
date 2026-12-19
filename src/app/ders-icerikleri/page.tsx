import type { Metadata } from "next";
import { ContentExplorer } from "@/components/content-explorer";
import { listContent } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Ders içerikleri" };

export default async function LessonsPage({
  searchParams,
}: {
  searchParams: Promise<{ sinif?: string }>;
}) {
  const { sinif } = await searchParams;
  const items = (await listContent({ publishedOnly: true })).filter((item) => item.type === "Ders");
  return (
    <section className="page-section">
      <div className="container">
        <div className="page-hero">
          <span className="eyebrow"><span className="eyebrow-dot" /> DERS KÜTÜPHANESİ</span>
          <h1>Konuları keşfet,<br /><span>anlamı derinleştir.</span></h1>
          <p>Sınıfına ve ünitelere göre hazırlanmış Din Kültürü ve Ahlak Bilgisi konu anlatımları.</p>
        </div>
        <ContentExplorer items={items} initialGrade={sinif ?? "Tüm sınıflar"} typeLabel="Ders anlatımları" />
      </div>
    </section>
  );
}
