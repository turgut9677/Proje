import type { Metadata } from "next";
import { ContentExplorer } from "@/components/content-explorer";
import { listContent } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Video dersler" };

export default async function VideosPage() {
  const items = (await listContent({ publishedOnly: true })).filter((item) => item.type === "Video");
  return (
    <section className="page-section">
      <div className="container">
        <div className="page-hero page-hero-video">
          <span className="eyebrow"><span className="eyebrow-dot" /> VİDEO DERSLER</span>
          <h1>İzleyerek keşfet,<br /><span>öğrenerek ilerle.</span></h1>
          <p>Önemli konuları anlaşılır ve akılda kalıcı video anlatımlarla kendi hızında öğren.</p>
        </div>
        <ContentExplorer items={items} typeLabel="Video dersler" />
      </div>
    </section>
  );
}
