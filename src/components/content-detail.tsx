import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Download, FileText, Play } from "lucide-react";
import { ContentCard } from "@/components/content-card";
import { findPublishedContentBySlug, getPublishedContent } from "@/lib/content";

function getYoutubeEmbed(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "youtu.be") return `https://www.youtube-nocookie.com/embed/${parsed.pathname.slice(1)}`;
    if (parsed.hostname === "www.youtube.com" || parsed.hostname === "youtube.com") {
      const id = parsed.searchParams.get("v") ?? parsed.pathname.match(/\/embed\/([^/]+)/)?.[1];
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : undefined;
    }
  } catch {
    return undefined;
  }
}

export function ContentDetail({
  slug,
  section,
}: {
  slug: string;
  section: "lessons" | "videos" | "resources";
}) {
  const item = findPublishedContentBySlug(slug);
  if (!item) notFound();
  if (
    (section === "lessons" && item.type !== "Ders") ||
    (section === "videos" && item.type !== "Video") ||
    (section === "resources" && ["Ders", "Video"].includes(item.type))
  ) notFound();
  const related = getPublishedContent()
    .filter((candidate) => candidate.slug !== item.slug && (candidate.grade === item.grade || candidate.subject === item.subject))
    .slice(0, 3);
  const embedUrl = getYoutubeEmbed(item.youtubeUrl);
  const isLocalFile = item.fileUrl.startsWith("/");

  return (
    <section className="page-section detail-section">
      <div className="container">
        <Link href={item.type === "Video" ? "/videolar" : item.type === "Ders" ? "/ders-icerikleri" : "/materyaller"} className="back-link"><ArrowLeft size={16} /> İçeriklere dön</Link>
        <div className="detail-layout">
          <article className="detail-main">
            <div className={`detail-cover art-${item.cover}`} style={item.coverImage ? { backgroundImage: `linear-gradient(180deg,rgba(8,19,43,.12),rgba(8,19,43,.6)),url("${item.coverImage}")` } : undefined}><span className="art-glow" /><span className="art-orbit orbit-one" /><span className="art-orbit orbit-two" /><span className="art-symbol">{item.type === "Video" ? <Play size={45} /> : <FileText size={45} />}</span><span className="art-label">{item.type}</span></div>
            <div className="detail-meta"><span>{item.grade}</span><i />{item.unit}<i />{new Date(item.publishedAt).toLocaleDateString("tr-TR")}</div>
            <h1>{item.title}</h1>
            <p className="detail-lead">{item.description}</p>
            {embedUrl && <div className="video-frame"><iframe src={embedUrl} title={item.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>}
            {item.fileType.toUpperCase() === "PDF" && item.fileUrl && <section className="pdf-preview"><h2>PDF önizleme</h2><iframe src={item.fileUrl} title={`${item.title} PDF önizlemesi`} /></section>}
            <div className="detail-body"><h2>Konu anlatımı</h2>{(item.body || item.description).split(/\n{2,}/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
            {item.id.startsWith("demo-") && <div className="demo-notice"><FileText size={17} /><span><b>Örnek içerik · Demo</b><small>Bu materyal platform örneği olarak hazırlanmıştır.</small></span></div>}
            {item.fileUrl ? <a className="button button-dark download-button" href={item.fileUrl} target={isLocalFile ? undefined : "_blank"} rel={isLocalFile ? undefined : "noreferrer"} download={isLocalFile}><Download size={17} /> {item.type === "Video" ? "Video bağlantısını aç" : "Kaynağı indir"} <ArrowRight size={15} /></a> : <div className="demo-notice"><FileText size={17} /><span><b>Örnek içerik</b><small>Bu örnek kaynak için henüz indirilebilir bir dosya eklenmedi.</small></span></div>}
            {item.type === "Video" && item.youtubeUrl && !embedUrl && <a className="text-link" href={item.youtubeUrl} target="_blank" rel="noreferrer">YouTube&apos;da izle <ArrowRight size={15} /></a>}
          </article>
          <aside className="detail-sidebar"><div className="detail-side-card"><span className="eyebrow">İÇERİK BİLGİSİ</span><div className="side-info-row"><span>Sınıf</span><b>{item.grade}</b></div><div className="side-info-row"><span>Ünite</span><b>{item.unit}</b></div><div className="side-info-row"><span>İçerik türü</span><b>{item.type}</b></div><div className="side-info-row"><span>Süre</span><b>{item.duration || "—"}</b></div></div><div className="detail-side-note"><span className="note-icon"><FileText size={16} /></span><p>Bu içerik faydalı oldu mu? <Link href="/iletisim">Görüşünü paylaş.</Link></p></div></aside>
        </div>
        {related.length > 0 && <div className="related-section"><div className="section-heading"><div><span className="eyebrow"><span className="eyebrow-dot" /> ÖĞRENMEYE DEVAM ET</span><h2>İlgili içerikler</h2></div></div><div className="content-grid">{related.map((candidate) => <ContentCard item={candidate} key={candidate.id} />)}</div></div>}
      </div>
    </section>
  );
}
