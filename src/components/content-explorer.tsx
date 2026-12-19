"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import type { LearningContent } from "@/lib/content";
import { ContentCard } from "@/components/content-card";

type Props = {
  items: LearningContent[];
  initialQuery?: string;
  initialGrade?: string;
  typeLabel?: string;
};

export function ContentExplorer({ items, initialQuery = "", initialGrade = "Tüm sınıflar", typeLabel = "Tüm içerikler" }: Props) {
  const [query, setQuery] = useState(initialQuery);
  const [grade, setGrade] = useState(initialGrade);
  const [type, setType] = useState("Tüm türler");
  const grades = useMemo(() => [...new Set(items.map((item) => item.grade).filter(Boolean))], [items]);
  const types = useMemo(() => [...new Set(items.map((item) => item.type))], [items]);
  const filtered = items.filter((item) => {
    const searchable = `${item.title} ${item.description} ${item.grade} ${item.unit} ${item.subject} ${item.tags.join(" ")}`.toLocaleLowerCase("tr");
    return (
      searchable.includes(query.trim().toLocaleLowerCase("tr")) &&
      (grade === "Tüm sınıflar" || item.grade === grade) &&
      (type === "Tüm türler" || item.type === type)
    );
  });

  return (
    <>
      <div className="explorer-toolbar">
        <label className="explorer-search">
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Konu, ünite veya anahtar kelime ara..." />
        </label>
        <div className="filter-selects">
          <label className="select-wrap"><SlidersHorizontal size={15} /><select value={grade} onChange={(event) => setGrade(event.target.value)} aria-label="Sınıfa göre filtrele">
            <option>Tüm sınıflar</option>{grades.map((value) => <option key={value}>{value}</option>)}
          </select></label>
          <label className="select-wrap"><select value={type} onChange={(event) => setType(event.target.value)} aria-label="İçerik türüne göre filtrele">
            <option>Tüm türler</option>{types.map((value) => <option key={value}>{value}</option>)}
          </select></label>
        </div>
      </div>
      <div className="results-caption"><span>{filtered.length} {filtered.length === 1 ? "içerik" : "içerik"} bulundu</span><span>{typeLabel}</span></div>
      {filtered.length ? (
        <div className="content-grid">{filtered.map((item) => <ContentCard item={item} key={item.id} />)}</div>
      ) : (
        <div className="empty-state"><span className="empty-icon"><Search size={21} /></span><h3>Aradığın içerik burada yok</h3><p>Filtrelerini değiştirmeyi veya başka bir kelime aramayı dene.</p></div>
      )}
    </>
  );
}
