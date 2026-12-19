# Ders Pusulası

Din Kültürü ve Ahlak Bilgisi içerikleri için Next.js App Router, React ve TypeScript tabanlı eğitim platformu. Yerel geliştirmede SQLite; Vercel'de kalıcı Neon Postgres veritabanı ve Vercel Blob kullanır.

## Başlangıç

```bash
npm install
cp .env.example .env.local
```

`.env.local` içindeki yönetici parolasını değiştirin ve en az 32 karakterlik rastgele bir `SESSION_SECRET` belirleyin. Yerel geliştirmede `DATABASE_URL` boş bırakılabilir; yerel SQLite veritabanı kullanılır.

```bash
npm run dev
```

Site: [http://localhost:3000](http://localhost:3000)  
Yönetim paneli: [http://localhost:3000/admin/giris](http://localhost:3000/admin/giris)

## Özellikler

- Mobil uyumlu ana sayfa, ders/video/kaynak katalogları, filtreleme ve içerik detay sayfaları.
- İçerik ekleme, düzenleme, silme; yayınlama/taslak; öne çıkarma; YouTube bağlantısı ve PDF/doküman/kapak görseli yükleme.
- Yerelde içerikler SQLite'ta tutulur; ilk çalıştırmada açıkça demo olan örnek kayıtlar eklenir.
- Yönetici oturumu HttpOnly, SameSite cookie ve HMAC imzasıyla korunur. Parola ve imza anahtarı yalnızca sunucu ortam değişkenleridir.
- Vercel'de içerikler Neon Postgres'e, dosyalar Vercel Blob'a kaydedilir. Vercel ortamında `DATABASE_URL` yoksa yerel SQLite'a geri dönülmez.
- Yerel dosya yüklemeleri geliştirme sırasında `data/uploads/` altında tutulur. Vercel yüklemeleri doğrudan Blob'a aktarılır; izin verilen türler PDF, PPT/PPTX, DOC/DOCX ve JPEG/PNG/WebP; üst sınır 10 MB.

## Vercel kurulumu

1. Vercel projesinin **Storage** bölümünden bir Neon Postgres veritabanı oluşturup `DATABASE_URL` değişkenini Production ve Preview ortamlarına bağlayın.
2. Bir **public Vercel Blob** store oluşturun. İstemciden güvenli ve 10 MB'a kadar dosya yüklemek için store bağlantısında `BLOB_READ_WRITE_TOKEN` ortam değişkenini etkinleştirin ve Production/Preview'a bağlayın.
3. Vercel proje ortam değişkenlerine `ADMIN_PASSWORD` (en az 12 karakter), `SESSION_SECRET` (en az 32 rastgele karakter), `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL` ve `NEXT_PUBLIC_INSTAGRAM_URL` ekleyin.
4. Mevcut yerel SQLite içeriğini ve dosyalarını korumak için Vercel CLI ile projeyi bağlayın, Development değişkenlerini alın ve yerel `.env.local` içine Vercel `DATABASE_URL` ile `BLOB_READ_WRITE_TOKEN` değerlerini koyun. Ardından:

   ```bash
   npm run migrate:vercel
   ```

   Migration tekrar çalıştırılabilir; içerik kayıtlarını slug üzerinden günceller. Eski veritabanı `data/egitim.db`, eski yüklemeler `data/uploads/` altında olmalıdır. Bağlantı ve Blob kimlik bilgileri olmadan migration çalıştırılamaz.
5. Değişiklikleri GitHub'a gönderip Vercel'de yeni bir deployment başlatın.

Vercel'in salt okunur uygulama dosya sistemine kalıcı veri yazılmaz. SQLite ve yerel dosya yazımları yalnızca Vercel dışındaki geliştirme akışında kullanılır.

## Ortam değişkenleri

| Değişken | Açıklama |
| --- | --- |
| `ADMIN_PASSWORD` | Yönetici parolası (en az 12 karakter) |
| `SESSION_SECRET` | İmzalı oturumlar için rastgele gizli anahtar (en az 32 karakter) |
| `DATABASE_URL` | Neon Postgres bağlantı adresi; Vercel ortamında zorunlu |
| `DATABASE_PATH` | Yalnızca yerel SQLite dosya yolu; varsayılan `data/egitim.db` |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob SDK ve istemci yükleme tokenları için sunucu tarafı token |
| `NEXT_PUBLIC_SITE_URL` | SEO metadata için site adresi |
| `NEXT_PUBLIC_CONTACT_EMAIL` | İletişim sayfasında kullanılacak e-posta adresi |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Öğretmenin Instagram profil bağlantısı |

## Kontroller

```bash
npm run typecheck
npm run lint
npm run build
```

## GitHub'a gönderme ve yeniden yayınlama

```bash
git add .
git commit -m "Fix Vercel serverless storage"
git push origin <branch-adı>
```

Vercel, bağlı GitHub dalına yapılan push sonrasında yeni deployment başlatır.
