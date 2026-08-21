/** Mineral Precision reminder: even a missing route should lead the visitor back into a composed, useful experience. */
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { SiteFrame } from "@/components/SiteFrame";

export default function NotFound() { return <SiteFrame><main className="not-found"><span className="meta">404 / Out of field</span><h1>This page<br/><em>is not here.</em></h1><p>It may have moved, or it may never have been part of the collection.</p><Link href="/" className="button button-dark">Return home <ArrowRight size={16}/></Link></main></SiteFrame>; }

