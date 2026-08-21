/** Mineral Precision reminder: the collection is an asymmetric catalog, letting materials and concise labels lead. */
import { ArrowRight, Check } from "lucide-react";
import { Link } from "wouter";
import { useMemo, useState } from "react";
import { SiteFrame } from "@/components/SiteFrame";
import { money, products } from "@/lib/catalog";

const filters = ["All", "Personal", "Studio", "Home"] as const;

export default function Devices() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const visible = useMemo(() => active === "All" ? products : products.filter((product) => product.category === active), [active]);
  return <SiteFrame><main className="page-main devices-page">
    <section className="page-intro"><span className="meta">Lumen collection / 2026</span><h1>Choose the tool.<br/><em>Keep the feeling.</em></h1><p>A compact collection of fictional objects designed to carry less visual and mental weight.</p></section>
    <section className="catalog-controls"><div role="tablist" aria-label="Filter device category">{filters.map((filter) => <button role="tab" aria-selected={active === filter} className={active === filter ? "selected" : ""} key={filter} onClick={() => setActive(filter)}>{filter}</button>)}</div><Link href="/compare" className="text-link">Compare devices <ArrowRight size={16}/></Link></section>
    <section className="catalog-grid">{visible.map((product, index) => <article className={`catalog-item catalog-${index + 1}`} key={product.slug}><Link href={`/devices/${product.slug}`} className="catalog-image"><img src={product.image} alt={product.imageAlt}/><span className="catalog-index">0{products.indexOf(product) + 1}</span></Link><div className="catalog-info"><div><span className="meta">{product.eyebrow}</span><h2>{product.name}</h2><p>{product.line}</p><strong>{money(product.price)}</strong></div><Link href={`/devices/${product.slug}`} className="circle-arrow" aria-label={`View ${product.name}`}><ArrowRight size={17}/></Link></div><ul>{product.highlights.slice(0, 2).map((highlight) => <li key={highlight}><Check size={14}/>{highlight}</li>)}</ul></article>)}</section>
    <section className="catalog-note"><span className="aperture-dot"/><div><span className="meta">One language. Many expressions.</span><h2>Every Lumen object<br/>is designed to work <em>together.</em></h2></div><p>Common gestures, considered materials, and support that does not ask you to start from scratch.</p></section>
  </main></SiteFrame>;
}

