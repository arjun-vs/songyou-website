"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const AWAY = "mimi-away";

/** Mimi stays away for good once someone closes her or takes her up on it. Only this wish is kept, in the browser. */
function isAway() {
  try { return localStorage.getItem(AWAY) === "1"; } catch { return false; }
}

/**
 * Mimi flies in from a random place when a page opens and lands in the corner with a small invitation.
 * She flies away while the download or the treat section is on screen, and returns after it.
 */
type Spot = { x: number; y: number };

/** Somewhere just outside the screen, on its left or top edge, measured from the corner she lands in. */
function outside(): Spot {
  const { innerWidth: w, innerHeight: h } = window;
  return Math.random() < 0.5 ? { x: -w, y: -Math.random() * h * 0.8 } : { x: -Math.random() * w * 0.8, y: -h };
}

export function FlyingMimi() {
  const reduce = useReducedMotion();
  const path = usePathname();
  /** Where she comes from and where she goes to; null while she is not here. */
  const [trip, setTrip] = useState<{ from: Spot; to: Spot } | null>(null);

  useEffect(() => {
    const check = () => {
      const busy = ["treat", "download"].some((id) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box && box.top < window.innerHeight && box.bottom > 0;
      });
      const here = !busy && !isAway();
      setTrip((now) => (here ? now ?? { from: outside(), to: outside() } : null));
    };
    let ready = false;
    const onScroll = () => { if (ready) check(); };
    // The page gets a moment to settle before she comes.
    const timer = setTimeout(() => { ready = true; check(); }, 900);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener("scroll", onScroll); };
  }, [path]);

  function leave() {
    try { localStorage.setItem(AWAY, "1"); } catch { /* She may come back on the next page. */ }
    setTrip(null);
  }

  return (
    <AnimatePresence>
      {trip && (
        <motion.aside
          aria-label="Support us"
          className="fixed bottom-4 right-4 z-30 flex items-center sm:bottom-6 sm:right-6"
          initial={reduce ? { opacity: 0 } : trip.from}
          animate={reduce ? { opacity: 1 } : { x: [trip.from.x, trip.from.x * 0.55, trip.from.x * 0.2, 0], y: [trip.from.y, trip.from.y * 0.75 + 50, trip.from.y * 0.25 - 60, 0] }}
          exit={reduce
            ? { opacity: 0, transition: { duration: 0.2 } }
            : { x: trip.to.x, y: trip.to.y, pointerEvents: "none", transition: { duration: 1.3, ease: "easeIn" } }}
          transition={{ duration: reduce ? 0.2 : 2.8, ease: "easeInOut" }}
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
