/** Mineral Precision reminder: comparison is a sparse decision surface with enough evidence and no needless noise. */
import { Check, Plus, X } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { SiteFrame } from "@/components/SiteFrame";
import { money, products } from "@/lib/catalog";

export default function Compare() {
  const [selected, setSelected] = useState<string[]>(["arc-one", "fieldbook-pro"]);
  const listed = products.filter((product) => selected.includes(product.slug));
  function toggle(slug: string) { setSelected((current) => current.includes(slug) ? current.filter((item) => item !== slug) : current.length < 3 ? [...current, slug] : current); }
  const rows = ["Display", "Processor", "Audio", "Battery", "Connectivity", "Finish", "Care"];
  function valueFor(product: typeof products[number], row: string) {
    const values: Record<string, string> = {
      Display: product.specs.find((item) => item.label === "Display")?.value || (product.slug === "halo-mini" ? "Soft status-light interface" : "Quiet-field controls"),
      Processor: product.specs.find((item) => item.label === "Processor")?.value || (product.slug === "arc-one" ? "Lumen A9 neural engine" : "On-device adaptive engine"),
      Audio: product.specs.find((item) => item.label === "Audio")?.value || (product.slug === "veil-audio" ? "11 mm planar drivers" : "Directional listening"),
      Battery: product.specs.find((item) => item.label === "Power")?.value || (product.slug === "fieldbook-pro" ? "18-hour creative day" : product.slug === "halo-mini" ? "Mains powered" : "10 h / 48 h case"),
      Connectivity: product.specs.find((item) => item.label === "Connectivity")?.value || "Bluetooth LE Audio",
      Finish: product.color,
      Care: product.slug === "fieldbook-pro" ? "Serviceable display and battery" : product.slug === "halo-mini" ? "Replaceable acoustic sleeve" : product.slug === "veil-audio" ? "Replaceable case cell" : "Serviceable battery module",
    };
    return values[row];
  }
  return <SiteFrame><main className="page-main compare-page">
    <section className="page-intro"><span className="meta">Collection / compare</span><h1>A useful<br/><em>difference.</em></h1><p>Select up to three devices. Read the essentials side by side and choose the object that better fits your day.</p></section>
    <section className="comparison-picker"><div><span className="meta">Your selection ({selected.length}/3)</span><p>Choose two or three objects to compare.</p></div><div className="picker-list">{products.map((product) => <button key={product.slug} onClick={() => toggle(product.slug)} className={selected.includes(product.slug) ? "picked" : ""} aria-pressed={selected.includes(product.slug)}>{selected.includes(product.slug) ? <Check size={16}/> : <Plus size={16}/>} {product.name}</button>)}</div></section>
    {listed.length ? <section className="comparison-table" aria-label="Product comparison"><div className="comparison-header"><span className="meta">Object</span>{listed.map((product) => <article key={product.slug}><img src={product.image} alt=""/><h2>{product.name}</h2><p>{money(product.price)}</p><span className="material-ribbon">{product.color} finish</span><Link href={`/devices/${product.slug}`} className="text-link">Details</Link><button onClick={() => toggle(product.slug)} aria-label={`Remove ${product.name}`}><X size={16}/></button></article>)}</div>{rows.map((row) => <div className="comparison-row" key={row}><span>{row}</span>{listed.map((product) => <p key={product.slug}>{valueFor(product, row)}</p>)}</div>)}</section> : <section className="empty-compare"><span className="meta">No objects selected</span><h2>Add a device to make a comparison.</h2><Link href="/devices" className="button button-dark">Browse devices</Link></section>}
    <section className="compare-footnote"><span className="aperture-dot"/><p>Every Lumen object shares the same promise: capable technology, explained in plain language.</p></section>
  </main></SiteFrame>;
}
