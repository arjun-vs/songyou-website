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

type Spot = { x: number; y: number };
type Flight = { x: number[]; y: number[]; rotate: number[] };

const FLIGHT_SECONDS = 3.2;
const STEPS = 96;

/** Somewhere just outside the screen, on its left or top edge, measured from the corner she lands in. */
function outside(): Spot {
  const { innerWidth: w, innerHeight: h } = window;
  return Math.random() < 0.5 ? { x: -w, y: -Math.random() * h * 0.8 } : { x: -Math.random() * w * 0.8, y: -h };
}

/**
 * One unbroken flight into the corner: a random bend, a flutter that calms down, and a lean into the way she moves.
 * The speed is part of the points, so they must be played with linear easing. Easing between points would stop her at each one.
 */
function flight(from: Spot): Flight {
  const bend = { x: from.x * (0.2 + Math.random() * 0.3), y: from.y * 0.4 + (Math.random() < 0.5 ? -1 : 1) * (60 + Math.random() * 80) };
  const phase = Math.random() * Math.PI * 2;
  const at = (t: number): Spot => {
    const left = (1 - t) ** 2;
    const done = 1 - left;
    const flutter = left * Math.min(1, t * 5);
    return {
      x: left * left * from.x + 2 * left * done * bend.x + flutter * 16 * Math.sin(t * 17 + phase),
      y: left * left * from.y + 2 * left * done * bend.y + flutter * 24 * Math.sin(t * 25 + phase),
    };
  };
  const points = Array.from({ length: STEPS + 1 }, (_, i) => at(i / STEPS));
  const lean = points.map((p, i) => {
    const speed = ((points[i + 1] ?? p).x - (points[i - 1] ?? p).x) * 0.8;
    return 16 * Math.tanh(speed / 16);
  });
  lean[STEPS] = 0;
  return { x: points.map((p) => p.x), y: points.map((p) => p.y), rotate: lean };
}

/**
 * Mimi flies in from a random place when a page opens and lands in the corner. Her small invitation opens once she is there.
 * She flies away while the download or the treat section is on screen, and returns after it.
 */
export function FlyingMimi() {
  const reduce = useReducedMotion();
  const path = usePathname();
  /** Her way in and where she goes to; null while she is not here. */
  const [trip, setTrip] = useState<{ way: Flight; to: Spot } | null>(null);

  useEffect(() => {
    const check = () => {
      const busy = ["treat", "download"].some((id) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box && box.top < window.innerHeight && box.bottom > 0;
      });
      const here = !busy && !isAway();
      setTrip((now) => (here ? now ?? { way: flight(outside()), to: outside() } : null));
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

  const invitation = {
    initial: { opacity: 0, x: reduce ? 0 : -14, visibility: "hidden" as const },
    animate: { opacity: 1, x: 0, visibility: "visible" as const, transition: { duration: 0.35, ease: "easeOut" as const, delay: reduce ? 0 : FLIGHT_SECONDS - 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  };

  return (
    <AnimatePresence>
      {trip && (
        <motion.aside
          aria-label="Support us"
          className="fixed bottom-4 right-4 z-30 flex items-center sm:bottom-6 sm:right-6"
          initial={reduce ? { opacity: 0 } : { x: trip.way.x[0], y: trip.way.y[0] }}
          animate={reduce ? { opacity: 1 } : { x: trip.way.x, y: trip.way.y }}
          // Two different curves bend her way out, and she speeds up from wherever she is.
          exit={reduce
            ? { opacity: 0, transition: { duration: 0.2 } }
            : { x: trip.to.x, y: trip.to.y, pointerEvents: "none", transition: { x: { duration: 1.6, ease: [0.5, 0, 0.9, 0.7] }, y: { duration: 1.6, ease: [0.3, 0, 0.7, 0.8] } } }}
          transition={reduce ? { duration: 0.2 } : { duration: FLIGHT_SECONDS, ease: "linear" }}
        >
          <Link href="/#treat" onClick={leave} className="group flex items-center">
            <motion.span
              className="relative z-10 -mr-4 block"
              initial={reduce ? false : { rotate: trip.way.rotate[0] }}
              animate={reduce ? undefined : { rotate: trip.way.rotate }}
              transition={{ duration: FLIGHT_SECONDS, ease: "linear" }}
            >
              <motion.span
                className="block"
                initial={reduce ? false : { y: 0, rotate: -3 }}
                animate={reduce ? undefined : { y: -7, rotate: 3 }}
                transition={{
                  y: { duration: 1.6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
                  rotate: { duration: 2.3, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
                }}
              >
                <Image src="/apps/mimi-happy.svg" alt="" width={64} height={64} className="h-14 w-14 sm:h-16 sm:w-16" />
              </motion.span>
            </motion.span>
            <motion.span {...invitation} className="flex min-h-11 items-center rounded-l-full border border-r-0 border-line bg-surface pl-6 pr-1 text-sm font-semibold transition-colors group-hover:text-lime">Buy me a coffee</motion.span>
          </Link>
          <motion.button {...invitation} type="button" onClick={leave} aria-label="Close" className="flex min-h-11 w-11 items-center justify-center rounded-r-full border border-l-0 border-line bg-surface text-muted transition-colors hover:text-text">
            <X className="h-4 w-4" aria-hidden />
          </motion.button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
