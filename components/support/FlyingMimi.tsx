"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const AWAY = "mimi-away";

/** Mimi stays away for good once someone closes her or takes her up on it. Only this wish is kept, in the browser. */
function isAway() {
  try { return localStorage.getItem(AWAY) === "1"; } catch { return false; }
}

/**
 * Mimi flies in once from the left and waits in the corner with a small invitation. She comes only
 * after a visitor has looked around, and leaves while the download or the treat section is on screen.
 */
export function FlyingMimi() {
  const reduce = useReducedMotion();
  const [here, setHere] = useState(false);

  useEffect(() => {
    const check = () => {
      const busy = ["treat", "download"].some((id) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box && box.top < window.innerHeight && box.bottom > 0;
      });
      setHere(window.scrollY > window.innerHeight * 0.8 && !busy && !isAway());
    };
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  function leave() {
    try { localStorage.setItem(AWAY, "1"); } catch { /* She may come back on the next page. */ }
    setHere(false);
  }

  return (
    <AnimatePresence>
      {here && (
        <motion.aside
          aria-label="Support us"
          className="fixed bottom-4 right-4 z-30 flex items-center sm:bottom-6 sm:right-6"
          initial={reduce ? { opacity: 0 } : { x: "-100vw", y: -60 }}
          animate={reduce ? { opacity: 1 } : { x: 0, y: [-60, -150, -40, -90, 0] }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: reduce ? 0.2 : 2.6, ease: "easeInOut" }}
        >
          <Link href="/#treat" onClick={leave} className="group flex items-center">
            <motion.span
              className="relative z-10 -mr-4 block"
              animate={reduce ? undefined : { y: [0, -7, 0], rotate: [-4, 4, -4] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image src="/apps/mimi-happy.svg" alt="" width={64} height={64} className="h-14 w-14 sm:h-16 sm:w-16" />
            </motion.span>
            <span className="flex min-h-11 items-center rounded-l-full border border-r-0 border-line bg-surface pl-6 pr-1 text-sm font-semibold transition-colors group-hover:text-lime">Buy me a coffee</span>
          </Link>
          <button type="button" onClick={leave} aria-label="Close" className="flex min-h-11 w-11 items-center justify-center rounded-r-full border border-l-0 border-line bg-surface text-muted transition-colors hover:text-text">
            <X className="h-4 w-4" aria-hidden />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
