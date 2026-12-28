"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/config";
import { Wordmark } from "@/components/shared/Wordmark";
import { CoffeeButton } from "@/components/shared/CoffeeButton";

export default function Navbar() {
  const path = usePathname();
  // The menu belongs to the page it was opened on, so moving to another page closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (path.startsWith("/admin")) return null;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled || open ? "border-b border-line bg-ink/85 backdrop-blur-xl" : ""}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-20 sm:px-8" aria-label="Main">
        <Link href="/" aria-label="SongYou home"><Wordmark size="text-[26px]" /></Link>
        <div className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={path === item.href ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${path === item.href ? "text-lime" : "text-muted hover:text-text"}`}>
              {item.label}
            </Link>
          ))}
          <CoffeeButton compact />
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <Link href="/download" className="rounded-full bg-lime px-4 py-2 text-sm font-bold text-ink">Download</Link>
          <button type="button" onClick={() => setOpenOn(open ? null : path)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-full p-2.5 text-text hover:bg-white/5">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="md:hidden"
            initial={reduce ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={reduce ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}>
            <div className="flex flex-col gap-1 px-5 pb-6">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} aria-current={path === item.href ? "page" : undefined}
                  className={`rounded-2xl px-4 py-3 text-lg font-bold ${path === item.href ? "bg-white/5 text-lime" : "text-text"}`}>
                  {item.label}
                </Link>
              ))}
              <CoffeeButton compact className="justify-start px-4 py-3 text-lg" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
