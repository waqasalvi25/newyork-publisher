import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef, type MouseEvent } from "react";
import { RevealText } from "@/components/motion/Reveal";
import { Link } from "@tanstack/react-router";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 80, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 80, damping: 20 });
  const onMove = (e: MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5);
  };
  return (
    <section id="top" ref={ref} onMouseMove={onMove} className="relative min-h-[100svh] overflow-hidden pt-32">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-accent/30 blur-[120px]" />
      <div className="relative mx-auto grid max-w-[1800px] items-center gap-16 px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-primary">
            <span className="h-px w-12 bg-primary" /> New York's Best Publisher · Est. NYC
          </motion.p>
          <h1 className="font-display text-[clamp(3.2rem,9vw,8.5rem)] font-light leading-[0.9] tracking-tight">
            <RevealText text="Hire the" />
            <br />
            <span className="italic"><RevealText className="text-gold-gradient" text="Best Book" /></span>
            <br />
            <RevealText text="Publisher." />
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1 }} className="mt-8 max-w-2xl text-xl text-muted-foreground">
            From first draft to bestseller shelf — writing, design, Amazon publishing and marketing, crafted for authors who refuse to be ordinary.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-10 flex flex-wrap items-center gap-6">
            <Link to="/contact-us" className="group relative overflow-hidden rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground">
              <span className="relative z-10">Contact Us</span>
              <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 group-hover:translate-x-0" />
            </Link>
            <div className="flex items-center gap-4">
              <span className="font-display text-5xl text-gold-gradient">#1</span>
              <span className="text-sm leading-tight text-muted-foreground">1000+ Satisfied<br />Authors</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative h-[520px] [perspective:1200px] lg:h-[760px]">
          <img src="/images/logo-3d.png" alt="New York's Best Publisher" className="absolute left-1/2 top-0 z-30 h-40 w-40 -translate-x-1/2 object-contain drop-shadow-2xl lg:h-56 lg:w-56" />
          <motion.img style={{ y: y1 }} src="/images/home-books.webp" alt="The Midnight Protocol by Victor Hale, published for Amazon Kindle and Barnes & Noble" className="absolute left-0 top-28 z-10 w-[82%] drop-shadow-2xl" />
          <motion.img style={{ y: y2 }} src="/images/book.webp" alt="Book mockup with Rewire Your Reality on the back and The Last Witness Sleeps on the front" className="absolute bottom-2 right-0 z-20 w-[46%] drop-shadow-2xl" />
          <div className="glass absolute bottom-[8%] left-0 z-40 rounded-2xl px-5 py-4">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Now on Amazon</p>
            <p className="font-display text-xl">★★★★★ <span className="text-primary">4.9</span></p>
          </div>
        </motion.div>
      </div>
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-xs uppercase tracking-[0.4em] text-muted-foreground md:block">
        Scroll to turn the page ↓
      </motion.div>
    </section>
  );
}
