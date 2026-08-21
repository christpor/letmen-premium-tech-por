/** Mineral Precision reminder: support reads like a humane field guide, giving answers without a maze. */
import { ArrowRight, ChevronDown, Search, Send } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { Link } from "wouter";
import { SiteFrame } from "@/components/SiteFrame";
import { faqItems } from "@/lib/catalog";

export default function Support() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const visible = useMemo(() => faqItems.filter((item) => `${item.question} ${item.answer}`.toLowerCase().includes(query.toLowerCase())), [query]);
  function submit(event: FormEvent) { event.preventDefault(); setSubmitted(true); }
  return <SiteFrame><main className="support-page">
    <section className="support-hero"><span className="meta light">Lumen support</span><h1>A direct line to<br/><em>what you need.</em></h1><p>Helpful information for a more considered relationship with your tools.</p><div className="support-search"><Search size={20}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search help and care" aria-label="Search help"/></div></section>
    <section className="support-topics"><div className="section-head"><div><span className="meta">Start here</span><h2>What can we<br/><em>help clarify?</em></h2></div></div><div className="topic-grid"><Link href="/devices"><span>01</span><h3>Find your Lumen</h3><p>Compare the collection with a clear head.</p><ArrowRight size={18}/></Link><a href="#care"><span>02</span><h3>Care & repair</h3><p>Keep your things working for longer.</p><ArrowRight size={18}/></a><a href="#contact"><span>03</span><h3>Talk to support</h3><p>Send a simple request to our prototype team.</p><ArrowRight size={18}/></a></div></section>
    <section className="faq-section" id="care"><div><span className="meta">Answers, without the runaround</span><h2>Common questions</h2><p>Search narrows this local help library in real time.</p></div><div className="faq-list">{visible.map((item, index) => <article key={item.question} className={open === index ? "open" : ""}><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>{item.question}</span><ChevronDown size={19}/></button>{open === index && <p>{item.answer}</p>}</article>)}{visible.length === 0 && <p className="muted">No help entries match that phrase. Send a note below instead.</p>}</div></section>
    <section className="contact-section" id="contact"><div><span className="meta light">A human starting point</span><h2>Tell us what is<br/><em>on your mind.</em></h2><p>This prototype does not transmit the form. It demonstrates a clear, considerate contact flow.</p></div>{submitted ? <div className="form-success"><span className="aperture-dot"/><h3>Message prepared.</h3><p>In a live Lumen experience, a specialist would reply with a clear next step.</p><button className="text-link light" onClick={() => setSubmitted(false)}>Send another note <ArrowRight size={16}/></button></div> : <form onSubmit={submit}><label>Your name<input required placeholder="Name"/></label><label>Email address<input required type="email" placeholder="name@example.com"/></label><label>How can we help?<textarea required placeholder="A short note is enough." rows={4}/></label><button className="button button-light">Prepare message <Send size={16}/></button></form>}</section>
  </main></SiteFrame>;
}

