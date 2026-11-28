export function MarqueeSection() {
  const press = ["BBC", "The New York Times", "Esquire", "Los Angeles Times", "NBC", "Forbes"];
  const row = [...press, ...press, ...press, ...press];
  return (
    <section aria-label="As featured in" className="border-y border-border bg-ink py-6 text-foreground">
      <div className="overflow-hidden">
        <div className="animate-marquee flex w-max gap-16 whitespace-nowrap">
          {row.map((p, i) => (
            <span key={i} className="font-display text-3xl italic md:text-4xl">{p}<span className="ml-16 text-primary">✦</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}
