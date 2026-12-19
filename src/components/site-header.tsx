"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BookOpen, Menu, Search, X } from "lucide-react";

const links = [
  { href: "/ders-icerikleri", label: "Ders içerikleri" },
  { href: "/videolar", label: "Video dersler" },
  { href: "/materyaller", label: "Kaynaklar" },
  { href: "/hakkimda", label: "Hakkımda" },
  { href: "/iletisim", label: "İletişim" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link className="brand" href="/" aria-label="Ders Pusulası ana sayfa">
          <span className="brand-mark"><BookOpen size={20} strokeWidth={2.2} /></span>
          <span>Ders <strong>Pusulası</strong></span>
        </Link>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Ana menü">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link className="nav-mobile-search" href="/arama">Arama yap <ArrowRight size={15} /></Link>
        </nav>
        <div className="nav-actions">
          <button
            type="button"
            className="icon-button search-button"
            aria-label="İçerik ara"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <Search size={19} />
          </button>
          <Link className="button button-small button-dark nav-cta" href="/ders-icerikleri">
            Keşfet <ArrowRight size={15} />
          </Link>
          <button
            className="icon-button menu-button"
            type="button"
            aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {searchOpen && (
        <form action="/arama" className="quick-search container">
          <Search size={18} />
          <input autoFocus aria-label="İçerik ara" name="q" placeholder="Konu, sınıf veya kaynak ara..." />
          <button type="submit" className="button button-small button-blue">Ara</button>
        </form>
      )}
    </header>
  );
}
