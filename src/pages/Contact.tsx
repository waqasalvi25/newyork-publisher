import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Enter, Masthead, PageShell } from "@/components/site/Editorial";
import { pages, serviceLinks } from "@/content/pages";

export function ContactPage() {
  const introduction = pages["contact-us"].blocks[0];
  const [emailDraft, setEmailDraft] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `Your name: ${String(data.get("name") ?? "")}\nYour email: ${String(data.get("email") ?? "")}\nServices: ${String(data.get("services") ?? "")}\n\n${String(data.get("message") ?? "")}`;
    window.location.href = `mailto:info@newyorksbestpublisher.com?subject=${encodeURIComponent(String(data.get("services") ?? "Book publishing"))}&body=${encodeURIComponent(body)}`;
    setEmailDraft(true);
  }
  return <PageShell>
    <Masthead title="Get in Touch With Us" number="03 / Contact"><Enter className="mt-10 max-w-2xl original-copy"><p>{introduction?.items.find(item => item.type === "text")?.text}</p></Enter></Masthead>
    <section className="contact-band"><div className="editorial-container contact-layout">
      <Enter><p className="mb-6 text-sm text-primary">Contact Us Now</p><h2 className="font-display text-4xl leading-tight md:text-5xl">It’s Time to Publish Your Own Book!</h2>
        <div className="contact-information">
          <a href="tel:+13322978582"><Phone /><span><small>Our Phone</small>+1(332)-297-8582</span><ArrowUpRight /></a>
          <a href="mailto:info@newyorksbestpublisher.com"><Mail /><span><small>Our Email</small>info@newyorksbestpublisher.com</span><ArrowUpRight /></a>
          <a href="https://www.google.com/maps/search/?api=1&query=4102%2012th%20St%20Long%20Island%20City%20NY%2011101" target="_blank" rel="noreferrer"><MapPin /><span><small>Address</small>4102, 12th St, Long Island City, NY, 11101</span><ArrowUpRight /></a>
        </div>
      </Enter>
      <Enter className="contact-form-wrap"><p className="mb-5 text-sm text-primary">Selected Contact</p><h2 className="font-display text-4xl leading-tight">Have a project in mind? Let’s get to work.</h2>
        <form onSubmit={submit} className="contact-form">
          <label>Your name<input name="name" required autoComplete="name" /></label>
          <label>Your email<input name="email" required type="email" autoComplete="email" /></label>
          <label>Services<input name="services" required list="original-services" /><datalist id="original-services">{serviceLinks.map(s => <option key={s.slug} value={s.name} />)}</datalist></label>
          <label>Your message (optional)<textarea name="message" rows={3} /></label>
          <Button type="submit" size="lg" className="h-auto w-full rounded-full py-5">Contact Now<Send /></Button>
          {emailDraft && <p role="status" className="text-sm text-muted-foreground">Your email draft is ready in your email app. Send it there to contact our team.</p>}
        </form>
      </Enter>
    </div></section>
    <div className="editorial-container contact-location"><MapPin className="size-8 text-primary" /><p className="font-display text-3xl md:text-5xl">Long Island City,<br /><em className="text-primary">New York.</em></p><span className="text-sm text-muted-foreground">4102, 12th St, Long Island City, NY, 11101</span></div>
  </PageShell>;
}
