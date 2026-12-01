import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useRouterState } from "@tanstack/react-router";
import { X } from "lucide-react";

const SENT_KEY = "nybp-offer-sent";
const OPEN_DELAY_MS = 2000;

export function OfferPopup() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SENT_KEY)) return;
    setOpen(false);
    setSent(false);
    const timer = window.setTimeout(() => setOpen(true), OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("input, button")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sessionStorage.setItem(SENT_KEY, "1");
    setSent(true);
  }

  if (!open) return null;

  const field = "w-full rounded-xl border border-paper-foreground/15 bg-paper px-4 py-3 text-paper-foreground outline-hidden transition-colors placeholder:text-paper-foreground/45 focus:border-primary";

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center">
      <button type="button" aria-label="Close offer" className="absolute inset-0 bg-ink/75 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-md overflow-hidden rounded-[1.75rem] border border-primary bg-ink p-6 text-foreground shadow-[0_30px_80px_rgb(0_0_0/0.45)] sm:p-8"
      >
        <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground">
          <X className="size-4" />
        </button>
        {sent ? (
          <div className="flex min-h-72 flex-col items-center justify-center px-4 text-center">
            <span className="font-display text-5xl text-primary">✦</span>
            <p className="mt-5 font-display text-3xl">Thank you — your story has begun.</p>
            <p className="mt-3 text-muted-foreground">Our publishing team will reach out shortly.</p>
          </div>
        ) : (
          <>
            <p className="pr-10 text-xs uppercase tracking-[0.35em] text-primary">10% off · limited</p>
            <h2 id={titleId} className="mt-3 whitespace-nowrap font-display text-[clamp(1.15rem,4.8vw,2.15rem)] leading-none">Book Publishing Offer</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Share your manuscript details and start the conversation with our New York publishing team.</p>
            <form onSubmit={submit} className="mt-6 space-y-3">
              <input required name="name" autoComplete="name" aria-label="Enter name" placeholder="Enter name" className={field} />
              <input required type="email" name="email" autoComplete="email" aria-label="Enter email" placeholder="Enter email" className={field} />
              <input required type="tel" name="phone" autoComplete="tel" aria-label="Enter phone" placeholder="Enter phone" className={field} />
              <textarea name="detail" rows={4} aria-label="Project detail" placeholder="Project detail" className={`${field} resize-none`} />
              <button type="submit" className="mt-2 w-full rounded-full bg-primary py-4 font-semibold text-primary-foreground transition-transform hover:scale-[1.02]">Send</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
