import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { FadeUp, RevealText } from "@/components/motion/Reveal";
import { landingServices } from "@/components/sections/ServicesSection";

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  const field = "w-full border-b border-border bg-transparent py-4 text-lg outline-hidden transition-colors placeholder:text-muted-foreground focus:border-primary";
  return (
    <section id="contact" className="relative py-32">
      <div className="mx-auto grid max-w-[1800px] gap-16 px-6 lg:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-primary">Final Chapter — Selected Contact</p>
          <h2 className="mt-6 font-display text-6xl leading-[0.95] md:text-8xl"><RevealText text="Have a project in mind?" /> <em className="text-gold-gradient"><RevealText text="Let's get to work." /></em></h2>
        </div>
        <FadeUp className="glass rounded-[2rem] p-8 md:p-12">
          {sent ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[380px] flex-col items-center justify-center text-center">
              <span className="font-display text-6xl text-primary">✦</span>
              <p className="mt-6 font-display text-3xl">Thank you — your story has begun.</p>
              <p className="mt-3 text-muted-foreground">Our publishing team will reach out shortly.</p>
            </motion.div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <input required aria-label="Your name" placeholder="Your name" className={field} />
              <input required type="email" aria-label="Your email" placeholder="Your email" className={field} />
              <select required aria-label="Services" defaultValue="" className={`${field} [&>option]:bg-card`}>
                <option value="" disabled>Services</option>
                {landingServices.map((s) => <option key={s.n}>{s.t}</option>)}
              </select>
              <textarea aria-label="Your message" rows={3} placeholder="Your message (optional)" className={field} />
              <button type="submit" className="mt-6 w-full rounded-full bg-primary py-5 font-semibold text-primary-foreground transition-transform hover:scale-[1.02]">Contact Now</button>
            </form>
          )}
        </FadeUp>
      </div>
    </section>
  );
}
