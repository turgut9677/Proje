import Link from "next/link";
import { ArrowUpRight, BookOpen, Camera } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" href="/">
            <span className="brand-mark"><BookOpen size={19} /></span>
            <span>Ders <strong>Pusulası</strong></span>
          </Link>
          <p>Merakla öğren, değerlerle büyü.<br />Derslerin için güvenilir bir başlangıç noktası.</p>
        </div>
        <div className="footer-links">
          <span className="footer-label">Keşfet</span>
          <Link href="/ders-icerikleri">Ders içerikleri</Link>
          <Link href="/videolar">Video dersler</Link>
          <Link href="/materyaller">Ücretsiz kaynaklar</Link>
        </div>
        <div className="footer-links">
          <span className="footer-label">Platform</span>
          <Link href="/hakkimda">Hakkımda</Link>
          <Link href="/iletisim">İletişim</Link>
          <Link href="/admin/giris">Yönetici girişi</Link>
        </div>
        <a
          href={process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/"}
          target="_blank"
          rel="noreferrer"
          className="footer-social"
          aria-label="Instagram"
        >
          <Camera size={18} /> Instagram <ArrowUpRight size={14} />
        </a>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Ders Pusulası</span>
        <span>Örnek içerikler demo amaçlıdır.</span>
      </div>
    </footer>
  );
}
