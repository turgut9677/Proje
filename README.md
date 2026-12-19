# Ders Pusulası

Din Kültürü ve Ahlak Bilgisi içerikleri için Next.js App Router, React, TypeScript ve SQLite tabanlı eğitim platformu.

## Başlangıç

```bash
npm install
cp .env.example .env.local
```

`.env.local` içindeki yönetici parolasını değiştirin ve en az 32 karakterlik rastgele bir `SESSION_SECRET` belirleyin. Ardından:

```bash
npm run dev
```

Site: [http://localhost:3000](http://localhost:3000)  
Yönetim paneli: [http://localhost:3000/admin/giris](http://localhost:3000/admin/giris)

## Özellikler

- Mobil uyumlu ana sayfa, ders/video/kaynak katalogları, filtreleme ve içerik detay sayfaları.
- İçerik ekleme, düzenleme, silme; yayınlama/taslak; öne çıkarma; YouTube bağlantısı ve PDF/doküman/kapak görseli yükleme.
- İçerikler SQLite veritabanında tutulur; ilk çalıştırmada açıkça demo olan örnek kayıtlar eklenir.
- Yönetici oturumu HttpOnly, SameSite cookie ve HMAC imzasıyla korunur. Parola ve imza anahtarı yalnızca sunucu ortam değişkenleridir.
- Dosya yüklemeleri `public/uploads/` klasöründe saklanır; izin verilen türler PDF, PPT/PPTX, DOC/DOCX ve JPEG/PNG/WebP; üst sınır 10 MB.

## Ortam değişkenleri

| Değişken | Açıklama |
| --- | --- |
| `ADMIN_PASSWORD` | Yönetici parolası (en az 12 karakter) |
| `SESSION_SECRET` | İmzalı oturumlar için rastgele gizli anahtar (en az 32 karakter) |
| `DATABASE_PATH` | SQLite dosyasının yolu; varsayılan `data/egitim.db` |
| `NEXT_PUBLIC_SITE_URL` | SEO metadata için site adresi |
| `NEXT_PUBLIC_CONTACT_EMAIL` | İletişim sayfasında kullanılacak e-posta adresi |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Öğretmenin Instagram profil bağlantısı |

`data/` ve yüklemeler yerel disktedir. Üretimde kalıcı disk kullanan bir Node.js sunucusu gerekir; geçici dosya sistemli serverless dağıtımlarda veritabanı ve yüklemeler için kalıcı bir veritabanı/nesne depolama hizmetine geçilmelidir.

## Kontroller

```bash
npm run typecheck
npm run lint
npm run build
```
