import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { FadeUp } from "@/components/motion/Reveal";

export function OfferSection() {
  return (
    <section className="relative overflow-hidden border-y border-border py-28">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-accent/30 via-transparent to-primary/20" />
      <div className="relative mx-auto grid max-w-[1800px] items-center gap-12 px-6 lg:grid-cols-[auto_auto_1fr]">
        <motion.div initial={{ scale: 0.6, rotate: -20, opacity: 0 }} whileInView={{ scale: 1, rotate: -8, opacity: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 80 }} className="mx-auto flex h-56 w-56 flex-col items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl">
          <span className="font-display text-7xl leading-none">10%</span>
          <span className="text-sm font-semibold uppercase tracking-widest">Off · Limited</span>
        </motion.div>
        <img src="/images/cta-wide.webp" alt="Tablet editions with Shadows Don't Lie and The Silence Between Us on the front covers" className="mx-auto w-full max-w-sm" />
        <FadeUp>
          <p className="text-xs uppercase tracking-[0.4em] text-primary">Book Publishing Offer</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl">Professional Author Publishing Services <em className="text-gold-gradient">in One Place!</em></h2>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">Our expert team simplifies your author journey, handling every complication with professionalism and care. Hire the best online book publishing services with New York Best Publishing and transform your manuscript into a masterpiece.</p>
          <Link to="/contact-us" className="mt-8 inline-block rounded-full border border-primary px-8 py-4 text-primary transition-colors hover:bg-primary hover:text-primary-foreground">Claim the offer →</Link>
        </FadeUp>
      </div>
    </section>
  );
}
