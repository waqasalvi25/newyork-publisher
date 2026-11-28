import { Link } from "@tanstack/react-router";
import { serviceLinks } from "@/content/pages";

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-border pt-20">
      <div className="mx-auto flex max-w-[1800px] flex-wrap justify-between gap-10 px-6 text-sm text-muted-foreground">
        <div className="max-w-xs">
          <img src="/images/logo-square.png" alt="New York's Best Publisher" className="mb-4 h-24 w-24 object-contain" />
          <p>The trusted name in publishing — amplifying stories and building literary legacies from New York to the world.</p>
        </div>
        <div className="flex flex-col gap-2">{serviceLinks.map((s) => <Link key={s.slug} to={s.to} className="hover:text-primary">{s.name}</Link>)}</div>
        <p>© {new Date().getFullYear()} New York's Best Publisher</p>
      </div>
      <p aria-hidden className="mt-16 whitespace-nowrap text-center font-display text-[13vw] leading-[0.8] text-gold-gradient">NY Best Publisher</p>
    </footer>
  );
}
