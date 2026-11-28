import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { booksFrom } from "@/content/books";
import { Content, Enter, Masthead, NextPage, PageShell } from "@/components/site/Editorial";
import { pages, serviceLinks } from "@/content/pages";

export function ServicesPage() {
  const aboutOffer = pages["about-us"].blocks[5];
  return <PageShell>
    <Masthead title="Services" number="02 / Services">
      <Enter className="mt-10 max-w-3xl"><Content block={aboutOffer} /></Enter>
      <div className="mt-12 flex items-center justify-between border-t border-border pt-6"><span className="text-sm text-muted-foreground">Amazon Publishing / Ghostwriting / Design / Writing / Marketing</span><ArrowDown className="shrink-0 text-primary" /></div>
    </Masthead>
    <section className="service-index editorial-container">
      {serviceLinks.map((service, i) => {
        const page = pages[service.slug];
        const preview = page.blocks[4]?.items.find(item => item.type === "text")?.text;
        const covers = booksFrom(i * 2).slice(0, 3);
        return <Enter key={service.slug}><Link to={service.to} className={`service-row service-tone-${i % 3}`}>
          <span className="service-number">0{i + 1}</span>
          <div><h2>{service.name}</h2><p>{preview}</p></div>
          <figure>{covers.map((book) => <img key={book.src} src={book.src} alt={book.title} loading="lazy" />)}</figure>
          <span className="service-arrow"><ArrowUpRight aria-label={`View ${service.name}`} /></span>
        </Link></Enter>;
      })}
    </section>
    <NextPage to="/contact-us" label="Contact Us" />
  </PageShell>;
}
