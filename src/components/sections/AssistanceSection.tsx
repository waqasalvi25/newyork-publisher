import { FadeUp, RevealText } from "@/components/motion/Reveal";

export function AssistanceSection() {
  return (
    <section className="relative bg-paper pb-32 text-paper-foreground">
      <div className="mx-auto max-w-[1800px] px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink p-10 text-foreground md:p-20">
          <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-primary/25 blur-[100px]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_16rem]">
            <FadeUp>
              <p className="text-xs uppercase tracking-[0.4em] text-primary">Online book publishing made for you</p>
              <h2 className="mt-6 font-display text-4xl leading-tight md:text-6xl">
                <RevealText text="Creative yet professional book publishers in the USA." />
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">Partner with world-class publishing experts and experience seamless, result-driven services that bring your book to life with excellence and impact. Our team simplifies the writing process so your manuscript raises your reader's experience in a worthwhile manner.</p>
            </FadeUp>
            <img src="/images/ghostwriting.png" alt="Notebook, pencil, and glasses — ghostwriting" className="mx-auto w-56" />
          </div>
        </div>
      </div>
    </section>
  );
}
