import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Content, Enter, Masthead, NextPage, PageShell } from "@/components/site/Editorial";
import { pages } from "@/content/pages";

export function AboutPage() {
  const blocks = pages["about-us"].blocks;
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [35, -35]);
  return <PageShell>
    <Masthead title="About Us" number="01 / About">
      <div className="about-opening" ref={ref}>
        <Enter className="about-introduction"><Content block={blocks[1]} /></Enter>
        <motion.figure {...(reduced ? {} : { style: { y } })} className="about-portrait"><Content block={blocks[2]} /><span aria-hidden className="portrait-rule" /></motion.figure>
      </div>
    </Masthead>
    <section className="editorial-band about-values"><div className="editorial-container">
      <Enter><Content block={blocks[3]} className="values-columns" /></Enter>
      <Enter className="mt-8"><Content block={blocks[4]} /></Enter>
    </div></section>
    <section className="editorial-band"><div className="editorial-container offer-layout">
      <Enter><Content block={blocks[5]} /></Enter><Enter className="offer-image"><Content block={blocks[6]} /></Enter>
    </div></section>
    <section className="editorial-band bg-ink"><div className="editorial-container grid gap-x-16 md:grid-cols-2">
      {blocks.slice(7).map((block, i) => <Enter key={i} className="offer-detail"><span className="mb-8 block font-display text-3xl text-primary">0{i + 1}</span><Content block={block} /></Enter>)}
    </div></section>
    <div className="editorial-container original-cover-strip"><Content block={blocks[0]} /></div>
    <NextPage to="/services" label="Services" />
  </PageShell>;
}
