import Link from "next/link";
import {
  ArrowDownRight, ArrowRight, BookOpen, CheckCircle2, GraduationCap, Play,
  Sparkles, Video, FileText, Layers3,
} from "lucide-react";
import { ContentCard } from "@/components/content-card";
import { listContent } from "@/lib/db";

export const dynamic = "force-dynamic";

const gradeTiles = [
  { grade: "9. Sınıf", label: "Temel kavramlarla sağlam bir başlangıç", icon: "09" },
  { grade: "10. Sınıf", label: "İnanç, ibadet ve yaşam üzerine", icon: "10" },
  { grade: "11. Sınıf", label: "Ahlak, değerler ve sorumluluk", icon: "11" },
  { grade: "12. Sınıf", label: "Dinî düşünce ve güncel meseleler", icon: "12" },
];

export default async function Home() {
  const contents = await listContent({ publishedOnly: true });
  const featured = contents.filter((item) => item.featured).slice(0, 3);
  const videos = contents.filter((item) => item.type === "Video").slice(0, 2);
  const resources = contents.filter((item) => ["PDF", "Sunum", "Çalışma kâğıdı"].includes(item.type)).slice(0, 2);

  return (
    <>
      <section className="hero">
        <div className="hero-grid-pattern" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> ÖĞRENMEYE AÇILAN YENİ BİR PENCERE</div>
            <h1>Eğitimde yeni bir bakış,<br /><span>öğrenmede yeni</span><br />bir yolculuk.</h1>
            <p>Dersleri keşfet, videoları izle, kaynaklara ulaş ve öğrenmeyi daha keyifli hâle getir.</p>
            <div className="hero-actions">
              <Link className="button button-blue" href="/ders-icerikleri">İçerikleri keşfet <ArrowRight size={17} /></Link>
              <Link className="button button-glass" href="/videolar"><Play size={16} fill="currentColor" /> Video dersleri izle</Link>
            </div>
            <div className="hero-proof"><span className="proof-avatars"><i>A</i><i>D</i><i>Ö</i></span><span>Öğrenmek için güzel bir başlangıç</span><span className="proof-star">✦</span></div>
          </div>
          <div className="hero-visual" aria-label="Öğrenme yolculuğu illüstrasyonu">
            <div className="visual-orbit orbit-large" />
            <div className="visual-orbit orbit-small" />
            <div className="visual-card visual-card-main">
              <div className="visual-card-top"><span className="visual-course-label"><span /> BUGÜNÜN KONUSU</span><span className="visual-dots">•••</span></div>
              <div className="visual-book"><span className="book-line line-a" /><span className="book-line line-b" /><BookOpen size={42} /></div>
              <span className="visual-card-kicker">DİN KÜLTÜRÜ · 9. SINIF</span>
              <strong>İnancın temel<br />esasları</strong>
              <div className="visual-progress"><span /><i /></div>
              <div className="visual-card-foot"><span>Ünite 1 / 4</span><span>% 68 tamamlandı</span></div>
            </div>
            <div className="floating-note note-top"><span className="note-icon"><Sparkles size={16} /></span><span><b>Merak et.</b><small>Keşfetmeye başla</small></span></div>
            <div className="floating-note note-bottom"><span className="note-icon note-icon-green"><CheckCircle2 size={17} /></span><span><b>Her gün bir adım</b><small>Öğrenme yolculuğun</small></span></div>
            <span className="visual-cross cross-one">✳</span><span className="visual-cross cross-two">✦</span>
          </div>
        </div>
        <div className="container hero-bottom"><span>ÖĞRENMENİN HER ADIMINDA YANINDAYIZ</span><ArrowDownRight size={16} /></div>
      </section>

      <section className="intro-strip">
        <div className="container intro-strip-inner">
          <span className="intro-icon"><GraduationCap size={21} /></span>
          <p>Din Kültürü ve Ahlak Bilgisi dersleri için <strong>tek bir yerde, özenle hazırlanmış kaynaklar.</strong></p>
          <Link href="/hakkimda">Yaklaşımımı tanı <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="section section-featured">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow"><span className="eyebrow-dot" /> ÖĞRENMEYE BAŞLA</span><h2>Öne çıkan <span>içerikler.</span></h2><p>İlgiyle hazırlanmış konu anlatımları ve öğrenme kaynakları.</p></div>
            <Link className="text-link" href="/ders-icerikleri">Tüm içerikleri gör <ArrowRight size={16} /></Link>
          </div>
          {featured.length ? <div className="content-grid">{featured.map((item) => <ContentCard item={item} key={item.id} />)}</div> : <div className="empty-state"><h3>Yeni içerikler hazırlanıyor</h3><p>Yakında bu alanda yeni ders içerikleri paylaşılacak.</p></div>}
        </div>
      </section>

      <section className="section section-grades">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow"><span className="eyebrow-dot" /> SEVİYENE GÖRE</span><h2>Hangi sınıftasın?</h2><p>Sınıf seviyene göre içeriklere kolayca ulaş.</p></div>
            <span className="heading-side-note">DOĞRU YERDEN BAŞLA <ArrowDownRight size={15} /></span>
          </div>
          <div className="grade-grid">{gradeTiles.map((item) => <Link href={`/ders-icerikleri?sinif=${encodeURIComponent(item.grade)}`} className="grade-tile" key={item.grade}><span className="grade-number">{item.icon}</span><div><h3>{item.grade}</h3><p>{item.label}</p></div><ArrowRight className="grade-arrow" size={17} /></Link>)}</div>
          <div className="topic-pills"><span>AYRICA KEŞFET</span><Link href="/ders-icerikleri">Genel Din Kültürü</Link><Link href="/ders-icerikleri">İslam tarihi</Link><Link href="/ders-icerikleri">Dinî kavramlar</Link><Link href="/materyaller">Etkinlikler</Link></div>
        </div>
      </section>

      <section className="section section-videos">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow"><span className="eyebrow-dot" /> İZLE · DİNLE · ÖĞREN</span><h2>Öğrenmenin <span>görsel hâli.</span></h2><p>Konuları kendi hızında, video derslerle keşfet.</p></div>
            <Link className="text-link" href="/videolar">Tüm videolar <ArrowRight size={16} /></Link>
          </div>
          {videos.length ? <div className="content-grid content-grid-two">{videos.map((item) => <ContentCard item={item} key={item.id} />)}</div> : <div className="empty-state"><span className="empty-icon"><Video size={20} /></span><h3>Video dersler yakında burada</h3></div>}
        </div>
      </section>

      <section className="resource-band">
        <div className="container resource-layout">
          <div className="resource-copy"><span className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> TAMAMEN ÜCRETSİZ</span><h2>İhtiyacın olan<br />kaynaklar, <span>yanında.</span></h2><p>Ders notları, sunumlar ve çalışma kâğıtlarıyla öğrenmeni destekleyecek dijital kaynaklar.</p><Link className="button button-light" href="/materyaller">Kaynakları keşfet <ArrowRight size={16} /></Link><div className="resource-points"><span><CheckCircle2 size={15} /> Ücretsiz erişim</span><span><CheckCircle2 size={15} /> Kolayca indir</span></div></div>
          <div className="resource-preview"><div className="resource-preview-top"><span><Layers3 size={16} /> KAYNAK KÜTÜPHANESİ</span><span>ÜCRETSİZ</span></div>{resources.length ? resources.map((item, index) => <Link href={`/materyaller/${item.slug}`} className="resource-row" key={item.id}><span className={`resource-file file-${index}`}><FileText size={18} /></span><span className="resource-row-copy"><b>{item.title}</b><small>{item.grade} · {item.fileType || item.type}</small></span><ArrowRight size={16} /></Link>) : <div className="resource-empty">Kaynaklar yakında eklenecek.</div>}<Link className="resource-all" href="/materyaller">Tüm kaynaklara göz at <ArrowRight size={15} /></Link></div>
        </div>
      </section>

      <section className="closing-cta"><div className="container closing-inner"><div><span className="eyebrow"><span className="eyebrow-dot" /> ÖĞRENME YOLCULUĞUN BURADA</span><h2>Her güzel yolculuk<br />küçük bir adımla başlar.</h2></div><Link className="button button-dark" href="/ders-icerikleri">İlk adımını at <ArrowRight size={17} /></Link></div></section>
    </>
  );
}
