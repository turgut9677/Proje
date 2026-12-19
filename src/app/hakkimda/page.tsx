import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, HeartHandshake, Lightbulb, Sparkles } from "lucide-react";

export const metadata: Metadata = { title: "Hakkımda" };

export default function AboutPage() {
  return <section className="page-section"><div className="container">
    <div className="about-hero"><div className="about-copy"><span className="eyebrow"><span className="eyebrow-dot" /> HAKKIMDA</span><h1>Öğrenmek, birlikte<br /><span>güzel.</span></h1><p>Merhaba, ben bir Din Kültürü ve Ahlak Bilgisi öğretmeniyim. Bu platformu, öğrenmeyi daha erişilebilir ve anlamlı kılmak için hazırlıyorum.</p><Link className="button button-dark" href="/iletisim">Tanışalım <ArrowRight size={16} /></Link></div><div className="about-illustration"><div className="about-circle"><BookOpenCheck size={52} strokeWidth={1.3} /></div><div className="about-float float-one"><Sparkles size={19} /></div><div className="about-float float-two"><HeartHandshake size={20} /></div><span className="about-caption">BİLGİ · MERAK · DEĞER</span></div></div>
    <div className="about-story"><span className="eyebrow"><span className="eyebrow-dot" /> BU PLATFORMUN AMACI</span><h2>Dersin ötesinde,<br /><span>öğrenme yolculuğu.</span></h2><div className="story-columns"><p>Her öğrencinin öğrenme biçimi farklı. Kimi okuyarak, kimi izleyerek, kimi de deneyerek daha iyi öğreniyor. Ders Pusulası; video anlatımları, konu özetlerini ve çalışma kaynaklarını bir araya getirerek herkesin kendi yolunu bulmasına yardımcı olmak için var.</p><p>Burada paylaşılan içerikler, Din Kültürü ve Ahlak Bilgisi derslerini anlaşılır, güncel ve hayatla bağlantılı hâle getirmeyi hedefliyor. Eğitimciler için de sınıfta kullanabilecekleri ilham verici materyaller sunuyor.</p></div></div>
    <div className="value-grid"><div><span><Lightbulb size={20} /></span><h3>Anlamaya odaklı</h3><p>Ezberden çok kavramayı, sorgulamayı ve bağlantı kurmayı destekleyen içerikler.</p></div><div><span><HeartHandshake size={20} /></span><h3>Değerlerle birlikte</h3><p>Saygı, sorumluluk ve empatiyi öğrenme deneyiminin doğal parçası kabul eden yaklaşım.</p></div><div><span><Sparkles size={20} /></span><h3>Herkes için erişilebilir</h3><p>Farklı öğrenme ihtiyaçlarına hitap eden sade ve ücretsiz dijital kaynaklar.</p></div></div>
    <div className="about-note"><span>✳</span><p>Bu sayfadaki profil metni örnek olarak hazırlanmıştır. Yönetici, bu metni kendi bilgileriyle güncelleyebilir.</p></div>
  </div></section>;
}
