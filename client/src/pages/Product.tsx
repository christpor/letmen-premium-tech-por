/** Mineral Precision reminder: detail pages isolate the object, reveal its facts, then invite a composed decision. */
import { ArrowLeft, ArrowRight, Check, Minus, Plus, ShieldCheck } from "lucide-react";
import { Link, useRoute } from "wouter";
import { useState } from "react";
import { SiteFrame } from "@/components/SiteFrame";
import { money, products } from "@/lib/catalog";
import { useCart } from "@/contexts/CartContext";

export default function ProductPage() {
  const [, params] = useRoute("/devices/:slug");
  const product = products.find((item) => item.slug === params?.slug);
  const { add } = useCart();
  const [finish, setFinish] = useState(product?.finish[0] || "");
  const [storage, setStorage] = useState(product?.storage[0] || "");
  const [added, setAdded] = useState(false);
  if (!product) return <SiteFrame><main className="not-found"><span className="meta">Unknown object</span><h1>We could not find that device.</h1><Link href="/devices" className="button button-dark">Browse devices <ArrowRight size={16}/></Link></main></SiteFrame>;
  function handleAdd() { if (product) { add(product, finish, storage); setAdded(true); window.setTimeout(() => setAdded(false), 2200); } }
  return <SiteFrame><main className="product-page">
    <div className="product-back"><Link href="/devices" className="text-link"><ArrowLeft size={16}/>All devices</Link><span className="meta">{product.eyebrow}</span></div>
    <section className="product-hero"><div className="product-visual"><img src={product.image} alt={product.imageAlt}/><span className="product-visual-label">Lumen / {product.slug.replace("-", " ")}</span></div><div className="product-purchase"><span className="meta">{product.category}</span><h1>{product.name}</h1><p className="product-line">{product.line}</p><p className="price">{money(product.price)}</p><div className="product-option"><span>Finish</span><div className="swatches">{product.finish.map((option, index) => <button key={option} className={finish === option ? "selected" : ""} onClick={() => setFinish(option)} aria-pressed={finish === option}><i className={`swatch swatch-${index}`}/>{option}</button>)}</div></div><div className="product-option"><span>Configuration</span><div className="storage-options">{product.storage.map((option, index) => <button key={option} className={storage === option ? "selected" : ""} onClick={() => setStorage(option)} aria-pressed={storage === option}>{option}{index > 0 && <small>+{money(index * 150)}</small>}</button>)}</div></div><button onClick={handleAdd} className="button button-primary full-button">{added ? <><Check size={17}/>Added to bag</> : <>Add to bag <Plus size={17}/></>}</button><p className="purchase-note"><ShieldCheck size={16}/>Free considered delivery and 30-day return window.</p></div></section>
    <section className="product-statement"><span className="meta">The short version</span><h2>{product.description}</h2></section>
    <section className="highlights-section"><div><span className="meta">Built around the essentials</span><h2>What stays with you.</h2></div><div>{product.highlights.map((highlight, index) => <article key={highlight}><span>0{index + 1}</span><h3>{highlight}</h3><p>{product.highlightNotes[index]}</p></article>)}</div></section>
    <section className="spec-section"><div><span className="meta">The particulars</span><h2>Defined by what<br/>it does <em>well.</em></h2></div><dl>{product.specs.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}</dl></section>
    <section className="product-next"><span className="meta light">Still considering</span><h2>See it alongside<br/>the rest.</h2><Link href="/compare" className="button button-light">Compare devices <ArrowRight size={16}/></Link></section>
  </main></SiteFrame>;
}
