import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FadeUp } from "@/components/motion/Reveal";

export function VisionSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const steps = ["Manuscript & Editing", "Formatting & Design", "Publishing & Distribution", "Marketing & Legacy"];
  return (
    <section ref={ref} className="relative overflow-hidden rounded-t-[3rem] bg-paper py-32 text-paper-foreground">
      <div className="mx-auto grid max-w-[1800px] items-center gap-16 px-6 lg:grid-cols-2">
        <motion.div style={{ rotate }} className="relative mx-auto w-full max-w-xl">
          <div className="overflow-hidden rounded-[2rem] bg-ink p-6 shadow-2xl">
            <img src="/images/book-stack.png" alt="The Memory Cell by David Jordan and Kingdom of Hollow Light by Rowan Blackthorn" className="w-full object-contain" />
          </div>
        </motion.div>
        <div>
          <FadeUp>
            <p className="text-xs uppercase tracking-[0.4em] text-accent">Chapter III — Your trusted USA partner</p>
            <h2 className="mt-6 font-display text-5xl leading-none md:text-6xl">Bringing Your Literary Vision <em className="text-accent">to Life</em></h2>
            <p className="mt-8 text-lg leading-relaxed opacity-80">We provide affordable and professional publishing solutions designed to meet all your author needs. Your aspirations are invaluable — we treat them with the care, dedication and expertise they deserve, ensuring your book stands out in a competitive industry.</p>
          </FadeUp>
          <ol className="mt-12 space-y-0">
            {steps.map((s, i) => (
              <FadeUp key={s} delay={i * 0.1}>
                <li className="group flex items-center justify-between border-t border-paper-foreground/15 py-5 transition-all hover:pl-4">
                  <span className="font-display text-2xl md:text-3xl">{s}</span>
                  <span className="text-sm opacity-50 transition-colors group-hover:text-accent group-hover:opacity-100">0{i + 1}</span>
                </li>
              </FadeUp>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
