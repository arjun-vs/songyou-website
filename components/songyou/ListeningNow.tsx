"use client";
import { useEffect, useState } from "react";

type Count = { now: number; month: number; at: number };
const HALF_HOUR = 30 * 60_000;

/** "24 people listening now · updated 5 min ago", or this month's number while few listen. Absent until known. */
export default function ListeningNow() {
  const [count, setCount] = useState<Count | null>(null);
  const [minutes, setMinutes] = useState(0);

  useEffect(() => {
    let last: Count | null = null;
    let asked = 0;
    const look = async () => {
      // Visible pages ask again once the number has been replaced.
      if (Date.now() - Math.max(asked, last?.at ?? 0) > HALF_HOUR && !document.hidden) {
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

  if (!count) return null;
  const people = (n: number) => `${new Intl.NumberFormat("en-IN").format(n)} ${n === 1 ? "person" : "people"}`;
  const text = count.now > 0 ? `${people(count.now)} listening now` : count.month > 0 ? `${people(count.month)} used it this month` : null;
  if (!text) return null;
  return (
    <p className="mt-3 inline-flex flex-wrap items-center justify-center gap-x-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm tabular-nums">
      <span aria-hidden className="h-2 w-2 rounded-full bg-lime" />
      <span className="font-semibold">{text}</span>
      <span className="text-muted">{minutes < 1 ? "updated just now" : `updated ${minutes} min ago`}</span>
    </p>
  );
}
