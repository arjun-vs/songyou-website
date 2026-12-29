"use client";
import { useEffect, useState } from "react";

type Count = { now: number; at: number };
const FIVE_MINUTES = 5 * 60_000;

/** "24 listening now · updated 5 min ago", as in the app. Absent while unknown or none. */
export default function ListeningNow() {
  const [count, setCount] = useState<Count | null>(null);
  const [minutes, setMinutes] = useState(0);

  useEffect(() => {
    let last: Count | null = null;
    let asked = 0;
    const look = async () => {
      // The answer comes from the CDN; only visible pages ask again.
      if (Date.now() - asked >= FIVE_MINUTES && !document.hidden) {
        asked = Date.now();
        try {
          const answer = await fetch("/api/count");
          if (answer.ok) { last = await answer.json(); setCount(last); }
        } catch { /* Offline: the last number stays, with its age. */ }
      }
      if (last) setMinutes(Math.max(0, Math.floor((Date.now() - last.at) / 60_000)));
    };
    look();
    const timer = setInterval(look, 60_000);
    return () => clearInterval(timer);
  }, []);

  if (!count || count.now < 1 || minutes >= 60) return null;
  return (
    <p className="mt-3 inline-flex flex-wrap items-center justify-center gap-x-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm tabular-nums">
      <span aria-hidden className="h-2 w-2 rounded-full bg-lime" />
      <span className="font-semibold">{new Intl.NumberFormat("en-IN").format(count.now)} listening now</span>
      <span className="text-muted">{minutes < 1 ? "updated just now" : `updated ${minutes} min ago`}</span>
    </p>
  );
}
