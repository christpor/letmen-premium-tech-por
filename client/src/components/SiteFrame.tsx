/** Mineral Precision reminder: navigation is a quiet precision instrument with the aperture mark as its visual anchor. */
import { FormEvent, ReactNode, useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, ShoppingBag, Menu, Search, X } from "lucide-react";
import { products, productImages } from "@/lib/catalog";
import { useCart } from "@/contexts/CartContext";

const nav = [
  ["Devices", "/devices"],
  ["Compare", "/compare"],
  ["Support", "/support"],
] as const;

export function SiteFrame({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [location, navigate] = useLocation();
  const { count } = useCart();
  const results = products.filter((product) => (`${product.name} ${product.category} ${product.line}`).toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setQuery("");
  }, [location]);

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    if (results[0]) navigate(`/devices/${results[0].slug}`);
    else navigate("/devices");
  }

  return (
    <div className="site-shell">
      <div className="announcement"><span>From idea to object, with less in the way.</span><Link href="/support">Designed to last <ArrowRight size={13} /></Link></div>
      <header className="topbar">
        <Link href="/" className="brand" aria-label="Lumen home">
          <img src={productImages.mark} alt="" className="brand-mark" />
          <span>LUMEN</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav.map(([label, href]) => <Link key={href} href={href} className={location === href ? "is-active" : ""}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button desktop-only" onClick={() => setSearchOpen(true)} aria-label="Search Lumen"><Search size={18} /></button>
          <Link href="/bag" className="bag-link" aria-label={`Bag with ${count} items`}><ShoppingBag size={18} /><span className="bag-count">{count}</span></Link>
          <button className="icon-button mobile-only" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={21} /></button>
        </div>
      </header>

      {mobileOpen && <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu">
        <div className="mobile-menu-head"><span className="meta">Explore Lumen</span><button className="icon-button" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={21} /></button></div>
        <nav aria-label="Mobile navigation">
          <Link href="/">Home <ArrowRight size={18} /></Link>
          {nav.map(([label, href]) => <Link key={href} href={href}>{label}<ArrowRight size={18} /></Link>)}
        </nav>
        <p>Fewer objects. More room for what matters.</p>
      </div>}

      {searchOpen && <div className="search-dialog-backdrop" onMouseDown={() => setSearchOpen(false)}>
        <section className="search-dialog" role="dialog" aria-modal="true" aria-label="Search Lumen" onMouseDown={(event) => event.stopPropagation()}>
          <div className="search-top"><span className="meta">Search the collection</span><button className="icon-button" onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={20} /></button></div>
          <form onSubmit={submitSearch} className="search-form"><Search size={20}/><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try “audio” or “Fieldbook”" aria-label="Search products" /></form>
          <div className="search-results">
            {query && results.length === 0 && <p className="muted">No products found. Try a different phrase.</p>}
            {(query ? results : products.slice(0, 3)).map((product) => <Link key={product.slug} href={`/devices/${product.slug}`} className="search-result"><span><b>{product.name}</b><small>{product.category}</small></span><ArrowRight size={16}/></Link>)}
          </div>
        </section>
      </div>}

      {children}
      <footer className="footer">
        <div className="footer-top"><Link href="/" className="brand"><img src={productImages.mark} alt="" className="brand-mark"/><span>LUMEN</span></Link><p>Technology, considered.<br/>Fictional products. Fully working prototype.</p></div>
        <div className="footer-links"><div><span className="meta">Explore</span><Link href="/devices">Devices</Link><Link href="/compare">Compare</Link><Link href="/bag">Bag</Link></div><div><span className="meta">Care</span><Link href="/support">Support</Link><Link href="/support">Repairability</Link><Link href="/support">Privacy</Link></div><div><span className="meta">Prototype note</span><p>Prices and checkout are simulated. No payments or personal data are collected.</p></div></div>
        <div className="footer-bottom"><span>© 2026 Lumen Concepts</span><span>Built as an original premium-tech experience.</span></div>
      </footer>
    </div>
  );
}
