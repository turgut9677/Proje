import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

export function StaticAdminNotice() {
  return (
    <section className="admin-login-section">
      <div className="admin-login-card">
        <Link className="admin-back-link" href="/">
          <ArrowLeft size={15} /> Siteye dön
        </Link>
        <span className="admin-login-mark"><BookOpen size={22} /></span>
        <span className="eyebrow"><span className="eyebrow-dot" /> STATİK YAYIN</span>
        <h1>İçerikler proje dosyalarından yönetiliyor.</h1>
        <p>
          Bu statik sürümde çevrim içi yönetici paneli ve dosya yükleme bulunmuyor.
          İçerikleri <code>src/lib/content.ts</code> dosyasından düzenleyip GitHub&apos;a
          gönderdiğinizde site yeniden oluşturulur.
        </p>
        <Link className="button button-dark login-submit" href="/ders-icerikleri">
          İçerikleri keşfet
        </Link>
      </div>
    </section>
  );
}
