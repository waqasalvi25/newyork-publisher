import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { serviceLinks } from "@/content/pages";

const ease = [0.22, 1, 0.36, 1] as const;

export const landingServices = [
  { n: "01", t: "Amazon Publishing", d: "We launch your book across Amazon KDP, paperback, hardcover and Kindle — optimized listings, categories and keywords built to rank and sell.", hue: "oklch(0.32 0.09 275)" },
  { n: "02", t: "Ghostwriting", d: "Your ideas, our pen. Seasoned ghostwriters capture your voice and turn vision into a compelling, publish-ready manuscript.", hue: "oklch(0.34 0.12 25)" },
  { n: "03", t: "Book Cover Design", d: "Covers that stop the scroll. Bespoke illustration, typography and genre-savvy design made to be judged — favorably.", hue: "oklch(0.28 0.08 275)" },
  { n: "04", t: "eBook Writing", d: "Digital-first books crafted for e-readers: structured, formatted and written to engage on every screen.", hue: "oklch(0.36 0.1 25)" },
  { n: "05", t: "Book Marketing", d: "Launch campaigns, author branding, social, PR and ads that put your story in front of the readers who need it.", hue: "oklch(0.3 0.07 275)" },
  { n: "06", t: "Author Web Design", d: "A stunning author website that sells your books, grows your mailing list and builds your literary brand online.", hue: "oklch(0.33 0.11 25)" },
];

function ServiceCard({ s }: { s: (typeof landingServices)[number] }) {
  return (
    <motion.article whileHover={{ y: -12 }} transition={{ duration: 0.5, ease }} className="group relative flex min-h-[440px] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-border p-8 lg:w-[520px]" style={{ background: `linear-gradient(160deg, ${s.hue}, var(--ink) 75%)` }}>
      <div className="flex items-start justify-between">
        <span className="font-display text-7xl font-light text-primary/80">{s.n}</span>
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground">↗</span>
      </div>
      <div className="pointer-events-none absolute -right-10 top-24 h-40 w-28 rotate-12 rounded-r-md border border-primary/20 bg-primary/5 transition-transform duration-700 group-hover:rotate-0 group-hover:scale-110" />
      <div>
        <h3 className="font-display text-4xl">{s.t}</h3>
        <p className="mt-4 text-muted-foreground">{s.d}</p>
        <Link to="/contact-us" className="mt-6 inline-block border-b border-primary pb-1 text-sm text-primary">Get a quote</Link>
        <Link to={serviceLinks[Number(s.n) - 1]?.to ?? "/services"} className="ml-6 inline-block border-b border-border pb-1 text-sm text-primary">Read More ↗</Link>
      </div>
    </motion.article>
  );
}

export function ServicesSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);
  return (
    <section id="services" ref={ref} className="relative bg-ink lg:h-[420vh]">
      <div className="top-0 flex flex-col overflow-hidden py-24 lg:sticky lg:h-screen lg:justify-center lg:py-0">
        <div className="mx-auto mb-12 flex w-full max-w-[1800px] items-end justify-between gap-8 px-6">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-primary">Chapter II — The Services</p>
            <h2 className="mt-4 font-display text-5xl md:text-7xl">Expert Publishing Solutions <em className="text-gold-gradient">for Every Author</em></h2>
          </div>
          <img src="/images/cta.png" alt="Tablet editions with The Memory Cell by David Jordan on the front covers" className="hidden w-64 shrink-0 lg:block" />
        </div>
        <motion.div style={{ x }} className="hidden gap-8 pl-8 lg:flex lg:pl-[max(2rem,calc((100vw-1800px)/2+2rem))]">
          {landingServices.map((s) => <ServiceCard key={s.n} s={s} />)}
        </motion.div>
        <div className="grid gap-6 px-6 sm:grid-cols-2 lg:hidden">
          {landingServices.map((s) => <ServiceCard key={s.n} s={s} />)}
        </div>
      </div>
    </section>
  );
}
