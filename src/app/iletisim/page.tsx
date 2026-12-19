import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Camera, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = { title: "İletişim" };

export default function ContactPage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "merhaba@derspusulasi.com";
  const instagram = process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/";
  return <section className="page-section"><div className="container"><div className="page-hero contact-page-hero"><span className="eyebrow"><span className="eyebrow-dot" /> İLETİŞİM</span><h1>Bir merhaba,<br /><span>güzel bir başlangıç.</span></h1><p>Bir sorunuz, öneriniz veya paylaşmak istediğiniz bir fikir mi var? Bana yazın.</p></div><div className="contact-layout"><div className="contact-aside"><div className="contact-aside-block"><span className="contact-icon"><Mail size={18} /></span><span><small>E-POSTA</small><a href={`mailto:${email}`}>{email}</a></span></div><div className="contact-aside-block"><span className="contact-icon"><Camera size={18} /></span><span><small>SOSYAL MEDYA</small><a href={instagram} target="_blank" rel="noreferrer">Instagram&apos;da takip et <ArrowUpRight size={13} /></a></span></div><div className="contact-aside-note"><span>✳</span><p>İçerik önerilerin ve geri bildirimlerin bu platformu daha iyi hâle getirmemize yardımcı olur.</p></div></div><ContactForm /></div><div className="contact-bottom"><Link href="/ders-icerikleri">Ders içeriklerini keşfet <ArrowUpRight size={15} /></Link><Link href="/hakkimda">Öğretmeni tanı <ArrowUpRight size={15} /></Link></div></div></section>;
}
