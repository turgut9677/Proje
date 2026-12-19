"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDown, ArrowLeft, ArrowUpRight, Check, FilePlus2, FileText, ImagePlus,
  LoaderCircle, LogOut, Pencil, Plus, Search, Trash2, Upload, X,
} from "lucide-react";
import { upload as uploadToBlob } from "@vercel/blob/client";
import { contentTypes, type ContentStatus, type ContentType, type LearningContent } from "@/lib/content";

type FormItem = Omit<LearningContent, "id">;
type Field = keyof FormItem;

const emptyForm: FormItem = {
  title: "", slug: "", description: "", body: "", type: "Ders", grade: "9. Sınıf",
  unit: "",   subject: "", cover: "blue", coverImage: "", youtubeUrl: "", fileUrl: "",
  fileType: "", fileSize: "", duration: "", featured: false, status: "draft",
  publishedAt: new Date().toISOString().slice(0, 10), tags: [],
};
const uploadExtensions: Record<string, string> = {
  "application/pdf": "pdf",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": "pptx",
  "application/vnd.ms-powerpoint": "ppt",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
  "application/msword": "doc",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

function makeSlug(value: string) {
  return value.toLocaleLowerCase("tr")
    .replaceAll("ı", "i").replaceAll("ğ", "g").replaceAll("ü", "u")
    .replaceAll("ş", "s").replaceAll("ö", "o").replaceAll("ç", "c")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function readableSize(bytes: number) {
  return bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function AdminDashboard({
  initialItems,
  useVercelBlob,
}: {
  initialItems: LearningContent[];
  useVercelBlob: boolean;
}) {
  const router = useRouter();
  const [items, setItems] = useState<LearningContent[]>(initialItems);
  const [form, setForm] = useState<FormItem>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const loading = false;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");
  const [uploading, setUploading] = useState<"file" | "image" | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const refresh = useCallback(async () => {
    const response = await fetch("/api/admin/content", { cache: "no-store" });
    if (response.status === 401) {
      router.replace("/admin/giris");
      return;
    }
    const result = await response.json();
    if (!response.ok) throw new Error(result.error ?? "İçerikler yüklenemedi.");
    setItems(result.items);
  }, [router]);

  function update<K extends Field>(key: K, value: FormItem[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function beginEdit(item: LearningContent) {
    const { id, ...values } = item;
    setEditingId(id);
    setForm(values);
    setError("");
    setNotice("");
    document.getElementById("content-editor")?.scrollIntoView({ behavior: "smooth" });
  }

  function newContent() {
    setEditingId(null);
    setForm({ ...emptyForm, publishedAt: new Date().toISOString().slice(0, 10) });
    setError("");
    setNotice("");
    document.getElementById("content-editor")?.scrollIntoView({ behavior: "smooth" });
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    const payload = {
      ...form,
      publishedAt: form.status === "published" && !form.publishedAt ? new Date().toISOString().slice(0, 10) : form.publishedAt,
    };
    try {
      const response = await fetch(editingId ? `/api/admin/content/${editingId}` : "/api/admin/content", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "İçerik kaydedilemedi.");
      await refresh();
      setNotice(editingId ? "İçerik güncellendi." : "İçerik oluşturuldu.");
      if (!editingId) {
        setForm(emptyForm);
        document.getElementById("content-list")?.scrollIntoView({ behavior: "smooth" });
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "İçerik kaydedilemedi.");
    } finally {
      setSaving(false);
    }
  }

  async function remove(item: LearningContent) {
    if (!window.confirm(`“${item.title}” içeriği silinsin mi? Bu işlem geri alınamaz.`)) return;
    setError("");
    try {
      const response = await fetch(`/api/admin/content/${item.id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "İçerik silinemedi.");
      setItems((current) => current.filter((entry) => entry.id !== item.id));
      if (editingId === item.id) newContent();
      setNotice("İçerik silindi.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "İçerik silinemedi.");
    }
  }

  async function upload(file: File, kind: "file" | "image") {
    setUploading(kind);
    setUploadProgress(0);
    setError("");
    try {
      if (file.size === 0 || file.size > 10 * 1024 * 1024) {
        throw new Error("Dosya 10 MB'dan küçük olmalıdır.");
      }
      if (useVercelBlob) {
        const extension = uploadExtensions[file.type];
        if (!extension) throw new Error("Bu dosya türüne izin verilmiyor.");
        const filename = `${crypto.randomUUID()}.${extension}`;
        const blob = await uploadToBlob(`uploads/${filename}`, file, {
          access: "public",
          handleUploadUrl: "/api/admin/upload-token",
          clientPayload: kind,
          multipart: file.size > 5 * 1024 * 1024,
          onUploadProgress: ({ percentage }) => setUploadProgress(Math.round(percentage)),
        });
        if (kind === "image") update("coverImage", blob.url);
        else {
          update("fileUrl", blob.url);
          update("fileType", file.name.split(".").pop()?.toUpperCase() ?? "");
          update("fileSize", readableSize(file.size));
        }
        setNotice("Dosya başarıyla yüklendi.");
        return;
      }

      const body = new FormData();
      body.set("file", file);
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Dosya yüklenemedi.");
      if (kind === "image") update("coverImage", result.url);
      else {
        update("fileUrl", result.url);
        update("fileType", file.name.split(".").pop()?.toUpperCase() ?? "");
        update("fileSize", readableSize(file.size));
      }
      setNotice("Dosya başarıyla yüklendi.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Dosya yüklenemedi.");
    } finally {
      setUploading(null);
      setUploadProgress(0);
    }
  }

  const visibleItems = items.filter((item) =>
    `${item.title} ${item.grade} ${item.unit}`.toLocaleLowerCase("tr").includes(query.toLocaleLowerCase("tr")),
  );
  const publishedCount = items.filter((item) => item.status === "published").length;

  return <section className="admin-area"><div className="container">
    <div className="admin-topbar"><Link className="brand" href="/"><span className="brand-mark"><FileText size={18} /></span><span>Ders <strong>Pusulası</strong></span></Link><div><Link href="/" target="_blank" className="admin-view-link">Siteyi görüntüle <ArrowUpRight size={14} /></Link><button className="admin-logout" onClick={async () => { await fetch("/api/admin/logout", { method: "POST" }); router.replace("/"); }}><LogOut size={15} /> Çıkış</button></div></div>
    <div className="admin-heading"><div><span className="eyebrow"><span className="eyebrow-dot" /> YÖNETİM PANELİ</span><h1>İçeriklerin <span>senin kontrolünde.</span></h1><p>Yeni içerik ekle, mevcut kaynaklarını kolayca yönet.</p></div><button className="button button-blue" onClick={newContent}><Plus size={17} /> Yeni içerik</button></div>
    <div className="admin-stats"><div><span>TOPLAM İÇERİK</span><b>{items.length}</b><small>Yönetim panelindeki tüm kayıtlar</small></div><div><span>YAYINDA</span><b>{publishedCount}</b><small>Ziyaretçilerin görebildiği içerikler</small></div><div><span>TASLAK</span><b>{items.length - publishedCount}</b><small>Henüz yayımlanmayan içerikler</small></div></div>
    <div className="admin-columns">
      <section className="admin-panel" id="content-editor"><div className="admin-panel-title"><span><FilePlus2 size={18} /></span><div><h2>{editingId ? "İçeriği düzenle" : "Yeni içerik oluştur"}</h2><p>İçerik bilgilerini doldur ve kaydet.</p></div>{editingId && <button className="icon-button" aria-label="Düzenlemeyi kapat" onClick={newContent}><X size={18} /></button>}</div>
        <form className="admin-form" onSubmit={save}>
          <label>İçerik başlığı<input required minLength={2} maxLength={140} value={form.title} onChange={(event) => { const title = event.target.value; setForm((current) => ({ ...current, title, ...(editingId ? {} : { slug: makeSlug(title) }) })); }} placeholder="Örn. İnancın temel esasları" /></label>
          <label>Sayfa adresi<input required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={form.slug} onChange={(event) => update("slug", event.target.value)} placeholder="inancin-temel-esaslari" /><small>Yalnızca küçük harf, rakam ve tire kullanın.</small></label>
          <label>Kısa açıklama<textarea required maxLength={360} rows={3} value={form.description} onChange={(event) => update("description", event.target.value)} placeholder="Bu içerikte öğrenciler ne öğrenecek?" /></label>
          <label>Konu anlatımı<textarea maxLength={12000} rows={6} value={form.body} onChange={(event) => update("body", event.target.value)} placeholder="Konu metnini buraya yazın..." /></label>
          <div className="admin-field-grid">
            <label>İçerik türü<select value={form.type} onChange={(event) => update("type", event.target.value as ContentType)}>{contentTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
            <label>Sınıf seviyesi<input list="grade-suggestions" value={form.grade} onChange={(event) => update("grade", event.target.value)} placeholder="Örn. 9. Sınıf" /><datalist id="grade-suggestions">{["Genel", ...Array.from({ length: 12 }, (_, index) => `${index + 1}. Sınıf`)].map((grade) => <option key={grade} value={grade} />)}</datalist></label>
          </div>
          <div className="admin-field-grid">
            <label>Ünite<input value={form.unit} onChange={(event) => update("unit", event.target.value)} placeholder="Örn. İnsan ve Din" /></label>
            <label>Konu / kategori<input value={form.subject} onChange={(event) => update("subject", event.target.value)} placeholder="Örn. İnanç" /></label>
          </div>
          {form.type === "Video" && <label>YouTube bağlantısı<input type="url" value={form.youtubeUrl} onChange={(event) => update("youtubeUrl", event.target.value)} placeholder="https://www.youtube.com/watch?v=..." /></label>}
          <div className="admin-field-grid">
            <label>Görsel tema<select value={form.cover} onChange={(event) => update("cover", event.target.value as FormItem["cover"])}>{[["blue", "Okyanus mavisi"], ["teal", "Turkuaz"], ["violet", "Mor"], ["amber", "Kehribar"], ["rose", "Gül"], ["cyan", "Açık mavi"]].map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>
            <label>Yayın tarihi<input type="date" value={form.publishedAt} onChange={(event) => update("publishedAt", event.target.value)} /></label>
          </div>
          <div className="upload-field"><span className="upload-label"><FileText size={15} /> PDF / doküman</span><label className="upload-drop"><Upload size={17} /><span>{uploading === "file" ? `Yükleniyor... ${uploadProgress}%` : form.fileUrl ? "Dosyayı değiştir" : "Dosya seç veya buraya bırak"}</span><small>PDF, PPT, DOC veya görsel · en fazla 10 MB</small><input type="file" accept=".pdf,.ppt,.pptx,.doc,.docx,.jpg,.jpeg,.png,.webp" disabled={uploading !== null} onChange={(event) => { const file = event.target.files?.[0]; if (file) void upload(file, "file"); event.currentTarget.value = ""; }} /></label>{form.fileUrl && <span className="uploaded-file"><Check size={14} /> {form.fileType} · {form.fileSize} <button type="button" onClick={() => { update("fileUrl", ""); update("fileType", ""); update("fileSize", ""); }} aria-label="Dosyayı kaldır"><X size={13} /></button></span>}</div>
          <div className="upload-field"><span className="upload-label"><ImagePlus size={15} /> Kapak görseli <small>isteğe bağlı</small></span><label className="upload-drop upload-drop-small"><ImagePlus size={17} /><span>{uploading === "image" ? `Yükleniyor... ${uploadProgress}%` : form.coverImage ? "Görseli değiştir" : "Kapak görseli seç"}</span><small>JPG, PNG veya WebP · en fazla 10 MB</small><input type="file" accept="image/jpeg,image/png,image/webp" disabled={uploading !== null} onChange={(event) => { const file = event.target.files?.[0]; if (file) void upload(file, "image"); event.currentTarget.value = ""; }} /></label>{form.coverImage && <div className="image-preview"><Image src={form.coverImage} alt="Kapak önizlemesi" width={70} height={48} unoptimized /><button type="button" onClick={() => update("coverImage", "")}>Görseli kaldır</button></div>}</div>
          <div className="admin-field-grid">
            <label>Süre / uzunluk<input value={form.duration} onChange={(event) => update("duration", event.target.value)} placeholder="Örn. 12 dk okuma" /></label>
            <label>Etiketler<input value={form.tags.join(", ")} onChange={(event) => update("tags", event.target.value.split(",").map((tag) => tag.trim()).filter(Boolean).slice(0, 12))} placeholder="iman, inanç, İslam" /><small>Virgülle ayırın.</small></label>
          </div>
          <label className="admin-checkbox"><input type="checkbox" checked={form.featured} onChange={(event) => update("featured", event.target.checked)} /><span>Ana sayfada öne çıkar</span></label>
          <label>Yayın durumu<select value={form.status} onChange={(event) => update("status", event.target.value as ContentStatus)}><option value="draft">Taslak olarak kaydet</option><option value="published">Hemen yayımla</option></select></label>
          {error && <div className="form-error" role="alert">{error}</div>}
          {notice && <div className="form-success" role="status">{notice}</div>}
          <div className="admin-form-actions"><button className="button button-dark" disabled={saving || uploading !== null}>{saving ? <LoaderCircle className="spin" size={16} /> : <Check size={16} />}{saving ? "Kaydediliyor..." : editingId ? "Değişiklikleri kaydet" : "İçeriği kaydet"}</button>{editingId && <button type="button" className="button button-muted" onClick={newContent}>Vazgeç</button>}</div>
        </form>
      </section>
      <section className="admin-panel admin-list-panel" id="content-list"><div className="admin-panel-title"><span><FileText size={18} /></span><div><h2>İçerik listesi</h2><p>{items.length} kayıt · en yeniden eskiye</p></div></div><label className="admin-list-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="İçerik ara..." /></label>
        {loading ? <div className="admin-loading"><LoaderCircle className="spin" size={20} /> İçerikler yükleniyor...</div> : <div className="admin-content-list">{visibleItems.map((item) => <article className="admin-content-row" key={item.id}><span className={`admin-row-icon art-${item.cover}`}><FileText size={17} /></span><div className="admin-row-copy"><b>{item.title}</b><small>{item.grade} · {item.type} · {item.unit}</small><span className={`status-pill status-${item.status}`}>{item.status === "published" ? "Yayında" : "Taslak"}</span></div><div className="admin-row-actions"><button title="Düzenle" aria-label={`${item.title} içeriğini düzenle`} onClick={() => beginEdit(item)}><Pencil size={15} /></button><button title="Sil" aria-label={`${item.title} içeriğini sil`} onClick={() => void remove(item)}><Trash2 size={15} /></button></div></article>)}{visibleItems.length === 0 && <div className="admin-list-empty">{query ? "Aramanla eşleşen içerik bulunamadı." : "Henüz içerik eklenmemiş."}<button onClick={newContent}>İlk içeriğini ekle <ArrowDown size={14} /></button></div>}</div>}
      </section>
    </div>
    <div className="admin-help"><span>İPUCU</span><p>Taslaklar ziyaretçilere görünmez. İçeriği yayımladığında uygun kategori sayfasında otomatik olarak listelenir.</p><Link href="/ders-icerikleri" target="_blank">Kategorileri görüntüle <ArrowLeft size={14} /></Link></div>
  </div></section>;
}
