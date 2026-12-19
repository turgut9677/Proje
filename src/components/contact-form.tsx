"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form className="contact-form" onSubmit={(event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const subject = encodeURIComponent(`Ders Pusulası iletişim: ${form.get("name")}`);
      const body = encodeURIComponent(`Ad: ${form.get("name")}\nE-posta: ${form.get("email")}\n\n${form.get("message")}`);
      const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "merhaba@derspusulasi.com";
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setSent(true);
    }}>
      <label>Adınız<input name="name" required placeholder="Adınızı yazın" /></label>
      <label>E-posta adresiniz<input name="email" type="email" required placeholder="ornek@mail.com" /></label>
      <label>Mesajınız<textarea name="message" rows={5} required placeholder="Size nasıl yardımcı olabilirim?" /></label>
      <button className="button button-dark" type="submit">{sent ? "E-posta uygulamanız açılıyor" : "Mesajı gönder"} {sent ? <Check size={16} /> : <ArrowRight size={16} />}</button>
      <small>Form, mesajınızı varsayılan e-posta uygulamanızda hazırlar.</small>
    </form>
  );
}
