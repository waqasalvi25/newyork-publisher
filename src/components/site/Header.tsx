import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks } from "./navLinks";

const ease = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 1, ease }} className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="glass mx-auto flex max-w-[1800px] items-center justify-between rounded-full px-5 py-3">
        <Link to="/" className="nav-brand flex min-w-0 items-center gap-2 font-display text-lg leading-none sm:gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white shadow-md sm:h-12 sm:w-12">
            <img src="/images/logo-mark.png" alt="" className="h-9 w-9 object-contain sm:h-10 sm:w-10" />
          </span>
          <span className="truncate text-sm sm:text-lg">New York's <em className="text-primary">Best</em> Publisher</span>
        </Link>
        <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          {navLinks.map((link) => (
            <Link key={link.label} to={link.to} {...("hash" in link ? { hash: link.hash } : {})} activeOptions={{ exact: true, includeHash: true }} activeProps={{ className: "text-primary" }} className="transition-colors hover:text-primary">{link.label}</Link>
          ))}
        </div>
        <Button asChild className="hidden rounded-full px-5 md:inline-flex"><Link to="/contact-us">Start your book<ArrowUpRight /></Link></Button>
        <Button variant="ghost" size="icon" aria-label={open ? "Close menu" : "Menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="shrink-0 md:hidden">{open ? <X /> : <Menu />}</Button>
      </nav>
      {open && (
        <div className="glass mx-auto mt-2 flex max-w-[1800px] flex-col gap-4 rounded-3xl p-6 md:hidden">
          {navLinks.map((link) => <Link key={link.label} to={link.to} {...("hash" in link ? { hash: link.hash } : {})} onClick={() => setOpen(false)} className="font-display text-2xl">{link.label}</Link>)}
        </div>
      )}
    </motion.header>
  );
}
