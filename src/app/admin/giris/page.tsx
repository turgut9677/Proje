"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Eye, EyeOff, LockKeyhole } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? "Giriş yapılamadı.");
        return;
      }
      router.replace("/admin");
    } catch {
      setError("Sunucuya bağlanılamadı. Lütfen yeniden deneyin.");
    } finally {
      setBusy(false);
    }
  }

  return <section className="admin-login-section"><div className="admin-login-card"><Link className="admin-back-link" href="/"><ArrowLeft size={15} /> Siteye dön</Link><span className="admin-login-mark"><BookOpen size={22} /></span><span className="eyebrow"><span className="eyebrow-dot" /> YÖNETİCİ ALANI</span><h1>Yeniden merhaba.</h1><p>İçeriklerini yönetmek için yönetici parolanla giriş yap.</p><form onSubmit={submit}><label>Yönetici parolası<div className="password-wrap"><LockKeyhole size={17} /><input value={password} onChange={(event) => setPassword(event.target.value)} type={visible ? "text" : "password"} autoComplete="current-password" required placeholder="Parolanı gir" /><button type="button" aria-label={visible ? "Parolayı gizle" : "Parolayı göster"} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>{error && <div className="form-error" role="alert">{error}</div>}<button className="button button-dark login-submit" disabled={busy}>{busy ? "Kontrol ediliyor..." : "Giriş yap"} <ArrowRight size={16} /></button></form><small>Yetkisiz girişler engellenir ve yönetim alanı korunur.</small></div></section>;
}
