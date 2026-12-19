# Ders Pusulası

Din Kültürü ve Ahlak Bilgisi içerikleri için Next.js App Router, React ve TypeScript tabanlı statik eğitim platformu. Sayfalar build sırasında HTML olarak üretilir; veritabanı veya sunucu runtime'ı gerekmez.

## Başlangıç

```bash
npm install
cp .env.example .env.local
```

`.env.local` içinde isterseniz iletişim e-postasını, Instagram bağlantısını ve canonical site adresini düzenleyin. Bunlar build sırasında siteye eklenir.

```bash
npm run dev
```

Site: [http://localhost:3000](http://localhost:3000)  
İçerik yönetimi bilgisi: [http://localhost:3000/admin](http://localhost:3000/admin)

## Özellikler

- Mobil uyumlu ana sayfa, ders/video/kaynak katalogları, filtreleme ve içerik detay sayfaları.
- Ders, video ve kaynaklar için build sırasında üretilen statik sayfalar; arama ve filtreleme tarayıcıda çalışır.
- SEO metadata, `robots.txt` ve içerik kayıtlarından üretilen `sitemap.xml`.
- İletişim formu mesajı varsayılan e-posta uygulamasında hazırlar.
- Yönetici panelinden yazma ve dosya yükleme kapalıdır. `/admin` sayfasında içeriklerin proje dosyalarından düzenlenmesi anlatılır.

## İçerikleri düzenleme

İçerik kayıtları [`src/lib/content.ts`](./src/lib/content.ts) içindeki `demoContent` dizisinde tutulur. Kayıt ekleyin veya düzenleyin; `status: "published"` içerikleri yayına, `status: "draft"` içerikleri taslağa alır. Slug alanı URL yolunu belirler. Değişiklikleri görmek için yerelde `npm run dev`, yayında ise GitHub'a push edip yeni bir Vercel deployment başlatın.

PDF, sunum ve görsel dosyalarını `public/kaynaklar/` gibi bir klasöre ekleyip içerik kaydındaki `fileUrl` alanına `/kaynaklar/dosya.pdf` yazabilirsiniz. Kapak görselleri de `public/` altında tutulabilir veya doğrudan erişilebilir bir URL kullanabilir.

## Vercel'e yayınlama

Vercel'de framework olarak Next.js ve build command olarak `npm run build` kullanın. `next.config.ts` içindeki `output: "export"` build çıktısını `out/` klasörüne yazar; veritabanı, dosya sistemi yazımı veya Vercel runtime ortam değişkeni gerekmez. İsteğe bağlı `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL` ve `NEXT_PUBLIC_INSTAGRAM_URL` değerlerini Vercel'de tanımlayabilirsiniz.

## Ortam değişkenleri

| Değişken | Açıklama |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site adresi ve sitemap; belirtilmezse Vercel alan adı kullanılır |
| `NEXT_PUBLIC_CONTACT_EMAIL` | İletişim sayfasındaki e-posta adresi |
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
git commit -m "Convert platform to static export"
git push origin <branch-adı>
```

Vercel, bağlı GitHub dalına yapılan push sonrasında yeni deployment başlatır.
