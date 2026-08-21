/** Mineral Precision reminder: the home page moves in an asymmetric editorial procession of light, matter, and information. */
import { ArrowDownRight, ArrowRight, Check, Plus } from "lucide-react";
import { Link } from "wouter";
import { SiteFrame } from "@/components/SiteFrame";
import { productImages, products } from "@/lib/catalog";

export default function Home() {
  return <SiteFrame>
    <main>
      <section className="hero">
        <img src={productImages.orbit} alt="Fictional Lumen wearable audio device in a dark studio" className="hero-image" />
        <div className="hero-copy"><p className="meta light">Lumen / 01</p><h1>Space for<br/><em>what matters.</em></h1><p className="hero-dek">Devices built to make the day feel less crowded, not more.</p><div className="hero-actions"><Link href="/devices" className="button button-light">Explore devices <ArrowRight size={16}/></Link><Link href="/support" className="text-link light">Why Lumen <ArrowDownRight size={16}/></Link></div></div>
        <div className="hero-spec"><span className="meta light">The intent</span><p>Less to manage.<br/>More to notice.</p></div>
      </section>

      <section className="intro-section"><div className="intro-kicker"><span className="aperture-dot"/><span className="meta">The Lumen approach</span></div><h2>Technology with a<br/><em>lighter footprint.</em></h2><p>Every Lumen concept is designed around durable materials, calm interfaces, and a repairable future. The result is a collection that works hard without constantly asking for attention.</p><Link href="/support" className="text-link">Our care principles <ArrowRight size={16}/></Link></section>

      <section className="feature-band feature-phone"><img src={productImages.phone} alt="Fictional Lumen personal device against a blue halo"/><div className="feature-copy light"><span className="meta light">New / Personal</span><h2>Arc One</h2><p>Everything you need. With a little more room to think.</p><Link href="/devices/arc-one" className="button button-light">Meet Arc One <ArrowRight size={16}/></Link></div><span className="feature-index light">01 / 04</span></section>

      <section className="collection-section"><div className="section-head"><div><span className="meta">The collection</span><h2>Made for the<br/><em>shape of your day.</em></h2></div><Link href="/devices" className="text-link">View all devices <ArrowRight size={16}/></Link></div><div className="collection-grid">{products.slice(0, 3).map((product, index) => <Link href={`/devices/${product.slug}`} className={`product-card card-${index + 1}`} key={product.slug}><div className="card-media"><img src={product.image} alt={product.imageAlt}/><span className="card-number">0{index + 1}</span></div><div className="card-detail"><div><span className="meta">{product.category}</span><h3>{product.name}</h3><p>{product.line}</p></div><span className="circle-arrow"><ArrowRight size={17}/></span></div></Link>)}</div></section>

      <section className="tactile-section"><div className="tactile-image"><img src={productImages.laptop} alt="Fictional graphite notebook computer on a mineral surface"/></div><div className="tactile-copy"><span className="meta">Studio / Fieldbook Pro</span><h2>Go further<br/>with less.</h2><p>One quiet, considered machine for the parts of work that need your full attention.</p><ul><li><Check size={16}/>A display that keeps the light honest.</li><li><Check size={16}/>All-day creative power.</li><li><Check size={16}/>Thoughtful ports. Fewer adapters.</li></ul><Link href="/devices/fieldbook-pro" className="button button-dark">Meet Fieldbook Pro <ArrowRight size={16}/></Link></div></section>

      <section className="service-section"><div className="service-quote"><span className="meta">A better relationship with your things</span><h2>Keep it. Care for it. <em>Pass it on.</em></h2></div><div className="service-list"><Link href="/support"><span>01</span><div><h3>Clarity over complexity</h3><p>Plain-language help, built into the experience.</p></div><Plus size={20}/></Link><Link href="/support"><span>02</span><div><h3>Designed for a long life</h3><p>Repair thinking is product thinking.</p></div><Plus size={20}/></Link><Link href="/support"><span>03</span><div><h3>Support that stays human</h3><p>Start with a person, not a maze.</p></div><Plus size={20}/></Link></div></section>

      <section className="closing-section"><span className="meta light">Lumen begins here</span><h2>Make room for<br/><em>better tools.</em></h2><Link href="/devices" className="button button-light">Find your Lumen <ArrowRight size={16}/></Link></section>
    </main>
  </SiteFrame>;
}

