import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { serviceLinks, type ContentBlock } from "@/content/pages";
import { Header } from "./Header";

const ease = [0.22, 1, 0.36, 1] as const;

export function Enter({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.8, ease }}>{children}</motion.div>;
}

export function Content({ block, className = "" }: { block: ContentBlock | undefined; className?: string }) {
  if (!block) return null;
  return <div className={`original-copy ${className}`}>{block.items.map((item, i) => {
    if (item.type === "image") return <img key={i} src={item.src} alt={item.alt ?? ""} loading="lazy" className="original-image" />;
    if (item.type === "link") return <Button key={i} asChild size="lg" className="mt-4 h-auto rounded-full px-7 py-4"><Link to="/contact-us">{item.text}<ArrowUpRight /></Link></Button>;
    if (item.type === "heading" && (item.text?.length ?? 0) < 180) return <h2 key={i}>{item.text}</h2>;
    return <p key={i}>{item.text}</p>;
  })}</div>;
}

export function PageShell({ children }: { children: ReactNode }) {
  return <main className="grain editorial-page"><Header />{children}<OriginalFooter /></main>;
}

export function Masthead({ title, number, children }: { title: string; number: string; children?: ReactNode }) {
  return <section className="editorial-masthead">
    <div className="editorial-container">
      <Enter><div className="mb-8 flex items-center justify-between border-b border-border pb-5 text-xs uppercase text-primary"><Link to="/" className="inline-flex items-center gap-2"><img src="/images/logo-mark.png" alt="" className="h-8 w-8 rounded-full bg-white object-contain" />New York’s Best Publisher</Link><span>{number}</span></div></Enter>
      <Enter><h1 className="editorial-title">{title}</h1></Enter>
      {children}
    </div>
  </section>;
}

export function NextPage({ to, label }: { to: "/services" | "/contact-us"; label: string }) {
  return <section className="editorial-container next-page"><Link to={to}><span className="font-display text-5xl md:text-7xl">{label}</span><ArrowUpRight className="size-12 md:size-20" /></Link></section>;
}

function OriginalFooter() {
  return <footer className="original-footer"><div className="editorial-container grid gap-10 md:grid-cols-3">
    <div><h2>Services</h2>{serviceLinks.map(s => <Link key={s.slug} to={s.to}>{s.name}</Link>)}</div>
    <div><h2>Say Hello</h2><a href="tel:+13322978582">+1(332) 297-8582</a><a href="mailto:info@newyorksbestpublisher.com">info@newyorksbestpublisher.com</a><p className="mt-4">4102, 12th St, Long Island City, NY, 11101</p></div>
    <div><Link to="/" className="inline-flex items-center gap-3 font-display text-3xl text-foreground"><img src="/images/logo-square.png" alt="" className="h-16 w-16 object-contain" />New York’s<br /><em className="text-primary">Best Publisher</em></Link><div className="mt-6 flex gap-4"><Link to="/about-us">About</Link><Link to="/services">Services</Link><Link to="/contact-us">Contact Us</Link></div></div>
  </div><div className="editorial-container mt-12 border-t border-border py-6 text-xs text-muted-foreground">©2025 New York’s Book Publisher. All Rights Reserved</div></footer>;
}
