/** Mineral Precision reminder: the bag is a brief, transparent inventory with a clear exit into the next action. */
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "wouter";
import { SiteFrame } from "@/components/SiteFrame";
import { money, products } from "@/lib/catalog";
import { useCart } from "@/contexts/CartContext";

export default function BagPage() {
  const { items, count, remove, updateQuantity } = useCart();
  const expanded = items.map((item) => ({ ...item, product: products.find((product) => product.slug === item.slug)! })).filter((item) => item.product);
  const subtotal = expanded.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  return <SiteFrame><main className="page-main bag-page"><section className="bag-heading"><span className="meta">Your bag / {count} items</span><h1>Selected with<br/><em>intention.</em></h1></section>{expanded.length === 0 ? <section className="bag-empty"><span className="aperture-dot"/><h2>Your bag is quiet.</h2><p>Explore the collection when you are ready.</p><Link href="/devices" className="button button-dark">Browse devices <ArrowRight size={16}/></Link></section> : <section className="bag-layout"><div className="bag-items">{expanded.map((item) => <article key={`${item.slug}-${item.finish}-${item.storage}`}><img src={item.product.image} alt=""/><div className="bag-item-info"><span className="meta">{item.product.category}</span><h2>{item.product.name}</h2><p>{item.finish} · {item.storage}</p><strong>{money(item.product.price)}</strong></div><div className="bag-item-actions"><button onClick={() => remove(item.slug)} className="remove" aria-label={`Remove ${item.product.name}`}><Trash2 size={16}/>Remove</button><div className="quantity" aria-label={`Quantity of ${item.product.name}`}><button onClick={() => updateQuantity(item.slug, item.quantity - 1)} aria-label="Decrease quantity"><Minus size={14}/></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.slug, item.quantity + 1)} aria-label="Increase quantity"><Plus size={14}/></button></div></div></article>)}</div><aside className="bag-summary"><span className="meta">Order summary</span><div><p>Subtotal <strong>{money(subtotal)}</strong></p><p>Delivery <strong>Included</strong></p><hr/><p className="total">Total <strong>{money(subtotal)}</strong></p></div><Link href="/checkout" className="button button-primary full-button">Continue to checkout <ArrowRight size={16}/></Link><small>Demo checkout. No payment details collected.</small></aside></section>}</main></SiteFrame>;
}

