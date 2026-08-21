/** Mineral Precision reminder: a short, unmistakably product-led sequence; each chapter owns the screen before giving way. */
import { ArrowRight, Check } from "lucide-react";
import { Link } from "wouter";
import { SiteFrame } from "@/components/SiteFrame";
import { productImages } from "@/lib/catalog";

export default function Home() {
  return <SiteFrame>
    <main className="home-rebuild">
      <section className="rebuild-hero">
        <img src={productImages.orbit} alt="Fictional Lumen wearable audio device in a dark studio" />
        <div className="rebuild-hero__shade"/>
        <div className="rebuild-hero__copy"><span className="meta light">Lumen / Personal audio</span><h1>Space for<br/><em>what matters.</em></h1><p>Tools that give your attention back to you.</p><div><Link href="/devices" className="button button-light">Explore Lumen <ArrowRight size={16}/></Link><Link href="/support" className="text-link light">The Lumen approach <ArrowRight size={16}/></Link></div></div>
        <div className="rebuild-hero__intent"><span className="meta light">The intent</span><p>Less to manage.<br/>More to notice.</p></div>
      </section>

      <section className="rebuild-arc">
        <img src={productImages.phone} alt="Fictional Lumen Arc One device suspended in a blue field"/>
        <div className="rebuild-arc__copy"><span className="meta light">New / Arc One</span><h2>The essential<br/>personal device.</h2><p>Private by default. Exceptionally capable. Clear about both.</p><div><Link href="/devices/arc-one" className="button button-light">Meet Arc One <ArrowRight size={16}/></Link><Link href="/compare" className="text-link light">Compare models <ArrowRight size={16}/></Link></div></div>
      </section>

      <section className="rebuild-collection">
        <header><div><span className="meta">The collection</span><h2>Made for the<br/><em>work around you.</em></h2></div><p>One calm language across studio, home, and the things you carry.</p></header>
        <div className="rebuild-pair">
          <article className="rebuild-panel rebuild-panel--fieldbook"><img src={productImages.laptop} alt="Fictional graphite Fieldbook Pro computer on a warm mineral surface"/><div><span className="meta">Studio / Fieldbook Pro</span><h3>All the room<br/>your work needs.</h3><p>Performance without the visual noise.</p><Link href="/devices/fieldbook-pro" className="text-link">Explore Fieldbook <ArrowRight size={16}/></Link></div></article>
          <article className="rebuild-panel rebuild-panel--halo"><img src={productImages.speaker} alt="Fictional Halo Mini speaker in a light mineral interior"/><div><span className="meta">Home / Halo Mini</span><h3>Sound that<br/>belongs in the room.</h3><p>Present when you want it. Quiet when you do not.</p><Link href="/devices/halo-mini" className="text-link">Explore Halo Mini <ArrowRight size={16}/></Link></div></article>
        </div>
      </section>

      <section className="rebuild-care"><div className="rebuild-aperture" aria-hidden="true"><i/><i/></div><div><span className="meta">Keep good things going</span><h2>Made to stay<br/>in your life.</h2></div><ul><li><Check size={16}/>Repairable thinking from the first sketch.</li><li><Check size={16}/>Plain-language support when you need it.</li><li><Check size={16}/>Materials chosen for another chapter.</li></ul><Link href="/support" className="button button-dark">Explore Lumen care <ArrowRight size={16}/></Link></section>

      <section className="rebuild-exit"><span className="meta light">The complete collection</span><h2>Choose a tool<br/>that leaves room.</h2><Link href="/devices" className="button button-light">Browse all devices <ArrowRight size={16}/></Link></section>
    </main>
  </SiteFrame>;
}
