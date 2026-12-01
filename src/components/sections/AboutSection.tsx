import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { bookCovers } from "@/content/books";
import { FadeUp } from "@/components/motion/Reveal";

const shelf = [bookCovers[2], bookCovers[6], bookCovers[7]];

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-40%"]);
  return (
    <section id="about" ref={ref} className="relative overflow-hidden py-32">
      <motion.p style={{ x }} aria-hidden className="stroke-text pointer-events-none whitespace-nowrap font-display text-[18vw] leading-none">
        Literary Legacy · Literary Legacy
      </motion.p>
      <div className="mx-auto -mt-16 max-w-[1800px] px-6 lg:px-10">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <FadeUp className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.4em] text-primary">Chapter I — Who we are</p>
            <h2 className="mt-6 max-w-3xl font-display text-5xl leading-[0.95] md:text-6xl">Professional Book Publishing Services <em className="text-gold-gradient">Online.</em></h2>
          </FadeUp>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-5">
            {[["1000+", "Authors published"], ["20+", "Core services"], ["24/7", "Author support"], ["NYC", "Based & proud"]].map(([n, l]) => (
              <div key={l} className="border-t border-border pt-4">
                <p className="font-display text-4xl text-primary">{n}</p>
                <p className="text-sm text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeUp>
            <img src="/images/story.webp" alt="Published titles A Sky Without Edges and Whispers Beneath the Lighthouse" className="w-full" />
          </FadeUp>
          <FadeUp delay={0.15} className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p className="font-display text-2xl leading-snug text-foreground first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-8xl first-letter:leading-[0.8] first-letter:text-primary">
              At New York Best Publishing, we specialize in guiding authors through every stage of their book journey—removing the complications and replacing them with clarity, expertise, and excellence.
            </p>
            <p>Our mission is to help you craft a literary masterpiece that elevates your author persona, strengthens your brand, and builds a lasting legacy in the world of literature. Your manuscript is transformed into a polished work of art that meets the highest industry standards, ensuring it captures the attention of the right audience.</p>
            <p>As an expert self-publishing company based in New York, we simplify the publishing process while providing professional support every step of the way. Whether it's editing, design, formatting, or distribution, New York Best Publishing is your partner in success.</p>
            <div className="flex items-end gap-4 pt-2">
              {shelf.map((book) => (
                <figure key={book.src} className="w-28 text-center sm:w-32">
                  <img src={book.src} alt={`${book.title} by ${book.author}`} className="mx-auto h-44 w-auto rounded-sm shadow-[12px_18px_30px_rgb(0_0_0/0.45)] sm:h-52" />
                  <figcaption className="mt-3 font-display text-sm leading-tight">{book.title}</figcaption>
                </figure>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
