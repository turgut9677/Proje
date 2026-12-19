import Link from "next/link";
import { ArrowUpRight, BookOpen, FileText, Play, Presentation, Sparkles } from "lucide-react";
import { getContentHref, type LearningContent } from "@/lib/content";

const typeIcon = {
  Ders: BookOpen,
  Video: Play,
  PDF: FileText,
  Sunum: Presentation,
  "Çalışma kâğıdı": FileText,
  Etkinlik: Sparkles,
};

export function ContentCard({ item, compact = false }: { item: LearningContent; compact?: boolean }) {
  const Icon = typeIcon[item.type];
  return (
    <article className={`content-card ${compact ? "content-card-compact" : ""}`}>
      <Link href={getContentHref(item)} className={`card-art art-${item.cover}`} style={item.coverImage ? { backgroundImage: `linear-gradient(180deg,rgba(8,19,43,.12),rgba(8,19,43,.6)),url("${item.coverImage}")` } : undefined} aria-label={item.title}>
        <div className="art-glow" />
        <span className="art-label"><Icon size={13} /> {item.type}</span>
        <span className="art-orbit orbit-one" />
        <span className="art-orbit orbit-two" />
        <span className="art-symbol"><Icon size={compact ? 30 : 36} strokeWidth={1.4} /></span>
        <span className="art-grade">{item.grade}</span>
        {item.id.startsWith("demo-") && <span className="demo-stamp">DEMO</span>}
      </Link>
      <div className="card-content">
        <div className="card-meta"><span>{item.unit || item.subject}</span><span className="meta-dot" />{item.duration}</div>
        <h3><Link href={getContentHref(item)}>{item.title}</Link></h3>
        {!compact && <p>{item.description}</p>}
        <Link href={getContentHref(item)} className="card-link">
          {item.type === "Video" ? "Dersi izle" : "İçeriği incele"}
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  );
}
