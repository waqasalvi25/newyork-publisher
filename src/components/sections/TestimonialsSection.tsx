import { motion } from "framer-motion";
import { useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const testimonials = [
  { quote: "New York's Best Publisher is truly the top publishing team in the USA. They helped me turn my aspirations into reality with their simple and smooth publishing process.", name: "Louis C. McKinnon", image: "/images/avatars/author-1.png" },
  { quote: "My book was polished and perfected by expert proofreaders at New York's Best Publisher. They made my publishing journey effortless by guiding me through every step with ease.", name: "Edward L. Berman", image: "/images/avatars/author-2.png" },
  { quote: "Working with New York's Best Publisher was seamless. They made the entire publishing process simple and stress-free.", name: "Sarah T. Williams", image: "/images/avatars/author-3.png" },
  { quote: "From editing to publishing, New York's Best Publisher delivered excellence with professionalism and care.", name: "Olivia M. Howard", image: "/images/avatars/author-4.png" },
];

export function TestimonialsSection() {
  const [i, setI] = useState(0);
  const current = testimonials[i];
  return (
    <section id="testimonials" className="relative py-32">
      <div className="mx-auto max-w-[1800px] px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-primary">Chapter IV — Testimonials</p>
            <h2 className="mt-4 font-display text-5xl md:text-7xl">Words from <em className="text-gold-gradient">our authors</em></h2>
          </div>
          <div className="flex gap-3">
            {["←", "→"].map((a, k) => (
              <button key={a} aria-label={k ? "Next" : "Previous"} onClick={() => setI((i + (k ? 1 : testimonials.length - 1)) % testimonials.length)} className="h-14 w-14 rounded-full border border-border text-xl transition-colors hover:bg-primary hover:text-primary-foreground">{a}</button>
            ))}
          </div>
        </div>
        <div className="relative mt-16 min-h-[320px]">
          <span aria-hidden className="absolute -left-4 -top-16 font-display text-[14rem] leading-none text-primary/15">"</span>
          <motion.blockquote key={i} initial={{ opacity: 0, rotateX: -60, y: 40 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} transition={{ duration: 0.9, ease }} className="relative [transform-origin:top]">
            <p className="max-w-5xl font-display text-3xl font-light leading-snug md:text-6xl">{current.quote}</p>
            <footer className="mt-10 flex items-center gap-4">
              <img src={current.image} alt="" className="h-14 w-14 rounded-full object-cover" />
              <span><span className="block font-semibold">{current.name}</span><span className="text-sm text-muted-foreground">Published author</span></span>
            </footer>
          </motion.blockquote>
        </div>
        <div className="mt-12 flex gap-2">
          {testimonials.map((item, k) => <button key={item.name} aria-label={`Testimonial ${k + 1}`} onClick={() => setI(k)} className={`h-1 rounded-full transition-all ${k === i ? "w-16 bg-primary" : "w-8 bg-border"}`} />)}
        </div>
      </div>
    </section>
  );
}
