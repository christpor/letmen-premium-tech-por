/** Mineral Precision reminder: the demo checkout makes form progress legible, reassuring, and deliberately unobtrusive. */
import { ArrowLeft, CheckCircle2, LockKeyhole } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link } from "wouter";
import { SiteFrame } from "@/components/SiteFrame";
import { money, products } from "@/lib/catalog";
import { useCart } from "@/contexts/CartContext";

export default function CheckoutPage() {
  const { items, clear } = useCart();
  const [complete, setComplete] = useState(false);
  const summary = items.reduce((sum, item) => sum + (products.find((product) => product.slug === item.slug)?.price || 0) * item.quantity, 0);
  function submit(event: FormEvent) { event.preventDefault(); setComplete(true); clear(); }
  return <SiteFrame><main className="page-main checkout-page"><Link href="/bag" className="text-link checkout-back"><ArrowLeft size={16}/>Back to bag</Link>{complete ? <section className="confirmation"><CheckCircle2 size={46}/><span className="meta">Prototype order confirmed</span><h1>That is all we<br/><em>need for now.</em></h1><p>Your request was simulated locally. No order was created and no payment details were collected.</p><Link href="/devices" className="button button-dark">Return to collection</Link></section> : items.length === 0 ? <section className="confirmation"><span className="aperture-dot"/><span className="meta">Nothing to complete</span><h1>Your bag is empty.</h1><Link href="/devices" className="button button-dark">Browse devices</Link></section> : <section className="checkout-layout"><form onSubmit={submit} className="checkout-form"><div><span className="meta">01 / Delivery</span><h1>Where should<br/><em>it find you?</em></h1></div><div className="form-grid"><label>First name<input required placeholder="First name"/></label><label>Last name<input required placeholder="Last name"/></label><label className="span-all">Email<input required type="email" placeholder="name@example.com"/></label><label className="span-all">Address<input required placeholder="Street and number"/></label><label>City<input required placeholder="City"/></label><label>Postal code<input required placeholder="Postal code"/></label></div><div className="checkout-notice"><LockKeyhole size={17}/><p>This is a simulated checkout. The form remains in this browser and does not collect or send personal data.</p></div><button className="button button-primary">Confirm demo order</button></form><aside className="checkout-summary"><span className="meta">Your selection</span>{items.map((item) => { const product = products.find((entry) => entry.slug === item.slug); return product ? <p key={item.slug}>{product.name} <strong>{money(product.price * item.quantity)}</strong></p> : null; })}<hr/><p className="total">Estimated total <strong>{money(summary)}</strong></p></aside></section>}</main></SiteFrame>;
}

