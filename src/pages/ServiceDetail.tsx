import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { bookCovers } from "@/content/books";
import { booksFrom } from "@/content/books";
import type { ContentBlock, ServiceSlug } from "@/content/pages";
import { pages, serviceLinks } from "@/content/pages";
import { Enter, NextPage, PageShell } from "@/components/site/Editorial";

type Book = (typeof bookCovers)[number];
type Photo = { src?: string; alt?: string };
type Quote = { quote: string; name: string; src?: string };
type Copy = { cta: string; headings: string[]; paragraphs: string[]; chips: string[] };
type ViewProps = { name: string; books: Book[]; banner?: Photo; photos: Photo[]; copy: Copy; quotes: Quote[] };

function story(blocks: ContentBlock[]): Copy {
  const headings: string[] = [];
  const paragraphs: string[] = [];
  const chips: string[] = [];
  let cta = "Contact Us";
  for (const block of blocks) {
    if (block.kind.includes("marquee") || block.kind.includes("testimonial") || block.kind.includes("image")) continue;
    for (const item of block.items) {
      const text = item.text?.trim();
      if (!text) continue;
      if (text === "Testimonials" || text.includes("Take it from our customers")) continue;
      if (item.type === "link") cta = text;
      else if (item.type === "heading" && text.length < 160) headings.push(text);
      else if (text.length >= 80) paragraphs.push(text);
      else if (!text.endsWith(":")) chips.push(text);
    }
  }
  return { cta, headings: [...new Set(headings)], paragraphs: [...new Set(paragraphs)], chips: [...new Set(chips)].slice(0, 6) };
}

function quotesFrom(block: ContentBlock | undefined): Quote[] {
  const combined = block?.items.find((item) => item.type === "text")?.text ?? "";
  const images = block?.items.filter((item) => item.type === "image") ?? [];
  const seen = new Set<string>();
  return [...combined.matchAll(/“([^”]+)”\s*([^“]+)/g)].flatMap((match, index) => {
    const name = match[2]?.trim();
    if (!name || seen.has(name)) return [];
    seen.add(name);
    return [{ quote: match[1] ?? "", name, src: images[index]?.src }];
  }).slice(0, 3);
}

function Cta({ label }: { label: string }) {
  return <Link to="/contact-us" className="svc-cta">{label}<ArrowUpRight /></Link>;
}

function Quotes({ quotes, variant }: { quotes: Quote[]; variant: "cards" | "list" | "feature" }) {
  if (!quotes.length) return null;
  if (variant === "list") {
    return <section className="editorial-container ghost-quotes"><h2>Testimonials</h2>{quotes.map((quote) => <blockquote key={quote.name}><p>“{quote.quote}”</p><footer>{quote.name}</footer></blockquote>)}</section>;
  }
  if (variant === "feature") {
    const [lead, ...rest] = quotes;
    return <section className="editorial-container quote-feature"><blockquote><p>“{lead?.quote}”</p><footer>{lead?.name}</footer></blockquote><div>{rest.map((quote) => <blockquote key={quote.name}><p>“{quote.quote}”</p><footer>{quote.name}</footer></blockquote>)}</div></section>;
  }
  return <section className="editorial-container svc-quotes-wrap"><h2>Testimonials</h2><div className="svc-quotes">{quotes.map((quote) => <blockquote key={quote.name}><p>“{quote.quote}”</p><footer>{quote.src && <img src={quote.src} alt="" />}<span>{quote.name}</span></footer></blockquote>)}</div></section>;
}

function AmazonView({ name, books, banner, copy, quotes }: ViewProps) {
  return <>
    <section className="amz">
      <div className="editorial-container amz-intro">
        <Enter>
          <p className="svc-kicker">Amazon Publishing</p>
          <h1>{name}</h1>
          {copy.paragraphs[0] && <p className="svc-lede">{copy.paragraphs[0]}</p>}
          <Cta label={copy.cta} />
        </Enter>
        <Enter>
          {copy.headings[0] && <h2>{copy.headings[0]}</h2>}
          {copy.paragraphs[1] && <p>{copy.paragraphs[1]}</p>}
        </Enter>
      </div>
      {banner?.src && <img className="amz-banner" src={banner.src} alt={banner.alt ?? name} />}
      <div className="editorial-container amz-products">
        {books.slice(0, 4).map((book) => <figure key={book.src}><img src={book.src} alt={book.title} /><figcaption><strong>{book.title}</strong><span>{book.author}</span></figcaption></figure>)}
      </div>
      <div className="editorial-container amz-notes">
        {copy.headings[1] && <h2>{copy.headings[1]}</h2>}
        {copy.paragraphs[2] && <p className="amz-lead">{copy.paragraphs[2]}</p>}
        {copy.paragraphs.slice(3, 4).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {copy.chips.length > 0 && <div className="amz-specs">{copy.chips.map((chip) => <span key={chip}>{chip}</span>)}</div>}
      </div>
    </section>
    <Quotes quotes={quotes} variant="feature" />
  </>;
}

function CoverView({ name, books, banner, copy, quotes }: ViewProps) {
  return <>
    <section className="cov-stage">
      <div className="cov-mosaic">
        {books.slice(0, 5).map((book) => <img key={book.src} src={book.src} alt={`${book.title} by ${book.author}`} />)}
      </div>
      <Enter>
        <p className="svc-kicker">Book Cover Designing</p>
        <h1>{name}</h1>
        {copy.paragraphs[0] && <p className="svc-lede">{copy.paragraphs[0]}</p>}
        <Cta label={copy.cta} />
      </Enter>
    </section>
    {banner?.src && <figure className="svc-banner editorial-container"><img src={banner.src} alt={banner.alt ?? name} /></figure>}
    <section className="editorial-container cov-essay">
      <img src={books[5]?.src} alt={books[5] ? `${books[5].title} by ${books[5].author}` : ""} />
      <Enter>
        {copy.headings[0] && <h2>{copy.headings[0]}</h2>}
        {copy.headings[1] && <h3>{copy.headings[1]}</h3>}
        {copy.paragraphs.slice(1, 3).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </Enter>
    </section>
    <section className="editorial-container cov-captions">
      {books.slice(6).map((book) => <figure key={book.src}><img src={book.src} alt={`${book.title} by ${book.author}`} /><figcaption>{book.title}<span>{book.author}</span></figcaption></figure>)}
    </section>
    <Quotes quotes={quotes} variant="cards" />
  </>;
}

function EbookView({ name, books, banner, photos, copy, quotes }: ViewProps) {
  return <>
    <section className="svc-hero">
      <div className="editorial-container svc-hero-grid">
        <Enter>
          <p className="svc-kicker">eBook Writing</p>
          <h1>{name}</h1>
          {copy.paragraphs[0] && <p className="svc-lede">{copy.paragraphs[0]}</p>}
          <Cta label={copy.cta} />
        </Enter>
        <div className="svc-hero-books">
          {books.slice(0, 3).map((book, i) => <img key={book.src} src={book.src} alt={`${book.title} by ${book.author}`} className={`svc-hero-book book-${i}`} />)}
        </div>
      </div>
    </section>
    <section className="svc-shelf">
      <div className="editorial-container svc-shelf-head"><h2>{copy.headings[0] ?? name}</h2></div>
      <div className="svc-rail">
        <div className="svc-rail-track">
          {[0, 1].map((copyIndex) => (
            <div key={copyIndex} className="svc-rail-set" aria-hidden={copyIndex === 1}>
              {books.map((book) => <img key={`${copyIndex}-${book.src}`} src={book.src} alt={copyIndex === 0 ? `${book.title} by ${book.author}` : ""} />)}
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="editorial-container svc-split">
      {photos[0]?.src && <img className="svc-photo" src={photos[0].src} alt={photos[0].alt ?? name} />}
      <Enter>
        {copy.headings[1] && <h2>{copy.headings[1]}</h2>}
        {copy.paragraphs.slice(1, 3).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </Enter>
    </section>
    {banner?.src && <figure className="svc-banner editorial-container"><img src={banner.src} alt={banner.alt ?? name} /></figure>}
    <Quotes quotes={quotes} variant="cards" />
  </>;
}

function GhostView({ name, books, banner, photos, copy, quotes }: ViewProps) {
  return <>
    <section className="ghost">
      <div className="editorial-container ghost-hero">
        <div>
          <p className="svc-kicker">Ghostwriting</p>
          <h1>{name}</h1>
          {copy.paragraphs[0] && <p className="svc-lede">{copy.paragraphs[0]}</p>}
          <Cta label={copy.cta} />
        </div>
        <div className="ghost-covers">
          {books.slice(0, 3).map((book) => <img key={book.src} src={book.src} alt={`${book.title} by ${book.author}`} />)}
        </div>
      </div>
      {banner?.src && <figure className="svc-banner editorial-container"><img src={banner.src} alt={banner.alt ?? name} /></figure>}
      <div className="editorial-container ghost-split">
        {photos[0]?.src && <img className="ghost-photo" src={photos[0].src} alt={photos[0].alt ?? name} />}
        <div className="ghost-body">
          {copy.headings[0] && <h2>{copy.headings[0]}</h2>}
          {copy.headings[1] && <p className="ghost-stand">{copy.headings[1]}</p>}
          {copy.paragraphs.slice(1, 3).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {copy.headings[2] && <h2>{copy.headings[2]}</h2>}
          {copy.paragraphs[3] && <p>{copy.paragraphs[3]}</p>}
        </div>
      </div>
    </section>
    <Quotes quotes={quotes} variant="cards" />
  </>;
}

function MarketingView({ name, books, banner, copy, quotes }: ViewProps) {
  const columns = copy.headings.slice(0, 3).map((heading, index) => ({ heading, text: copy.paragraphs[index + 1] }));
  return <>
    <section className="mkt">
      <div className="editorial-container">
        <div className="mkt-hero">
          <div>
            <p className="svc-kicker">Marketing</p>
            <h1>{name}</h1>
          </div>
          <div>
            {copy.paragraphs[0] && <p className="svc-lede">{copy.paragraphs[0]}</p>}
            <Cta label={copy.cta} />
          </div>
        </div>
        {banner?.src && <img className="mkt-banner" src={banner.src} alt={banner.alt ?? name} />}
        <div className="mkt-cols">
          {columns.map((column) => <article key={column.heading}><h2>{column.heading}</h2>{column.text && <p>{column.text}</p>}</article>)}
        </div>
        <div className="mkt-cluster">
          {books.slice(0, 5).map((book) => <figure key={book.src}><img src={book.src} alt={`${book.title} by ${book.author}`} /><figcaption>{book.title}<span>{book.author}</span></figcaption></figure>)}
        </div>
        {copy.chips.length > 0 && <div className="svc-chips">{copy.chips.map((chip) => <span key={chip}>{chip}</span>)}</div>}
      </div>
    </section>
    <Quotes quotes={quotes} variant="cards" />
  </>;
}

function WebView({ name, books, banner, photos, copy, quotes }: ViewProps) {
  const menu = copy.chips.length ? copy.chips : copy.headings.slice(0, 4);
  return <>
    <section className="web">
      <div className="editorial-container web-hero">
        <Enter>
          <p className="svc-kicker">Web Design</p>
          <h1>{name}</h1>
          {copy.paragraphs[0] && <p className="svc-lede">{copy.paragraphs[0]}</p>}
          <div className="web-menu">{menu.map((item) => <span key={item}>{item}</span>)}</div>
          <Cta label={copy.cta} />
        </Enter>
        <div className="web-frame">
          <div className="web-chrome" aria-hidden><i /><i /><i /></div>
          {banner?.src && <img src={banner.src} alt={banner.alt ?? name} />}
        </div>
      </div>
      <div className="editorial-container web-bento">
        <img className="web-book" src={books[0]?.src} alt={books[0] ? `${books[0].title} by ${books[0].author}` : ""} />
        <Enter>
          {copy.headings[0] && <h2>{copy.headings[0]}</h2>}
          {copy.paragraphs[1] && <p>{copy.paragraphs[1]}</p>}
        </Enter>
        <div className="web-side">
          {photos[0]?.src && <img src={photos[0].src} alt={photos[0].alt ?? name} />}
          <img src={books[1]?.src} alt={books[1] ? books[1].title : ""} />
        </div>
      </div>
    </section>
    <Quotes quotes={quotes} variant="cards" />
  </>;
}

const views: Record<ServiceSlug, (props: ViewProps) => ReactNode> = {
  "amazon-publishing": AmazonView,
  "book-cover-designing": CoverView,
  "ebook-writing": EbookView,
  ghostwriting: GhostView,
  marketing: MarketingView,
  "web-design": WebView,
};

export function ServiceDetailPage({ slug }: { slug: ServiceSlug }) {
  const page = pages[slug];
  const index = serviceLinks.findIndex((service) => service.slug === slug);
  const photos = page.blocks.flatMap((block) => block.items).filter((item): item is Photo & { src: string } => item.type === "image" && Boolean(item.src) && !item.src?.includes("/covers/") && !item.src?.includes("/avatars/") && !item.src?.includes("/pages/"));
  const View = views[slug];
  return <PageShell>
    <View
      name={page.name}
      books={booksFrom(index * 2)}
      banner={page.blocks[0]?.items.find((item) => item.type === "image")}
      photos={photos}
      copy={story(page.blocks)}
      quotes={quotesFrom(page.blocks.find((block) => block.kind.includes("testimonials")))}
    />
    <NextPage to="/contact-us" label="Contact Us" />
  </PageShell>;
}
