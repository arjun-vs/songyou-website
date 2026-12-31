"use client";
import { useEffect, useState } from "react";

const two = (value: number) => String(value).padStart(2, "0");

/** Counts down to the visitor's own midnight, then wishes them a happy new year. */
export default function NewYearCountdown({ year }: { year: number }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => { clearTimeout(first); clearInterval(timer); };
  }, []);
  // The visitor's clock is only known in the browser, so the server leaves the time out.
  const left = now === null ? null : Math.ceil((new Date(year, 0, 1).getTime() - now) / 1000);
  const days = left === null ? 0 : Math.floor(left / 86400);
  const words = left === null ? `Welcome ${year}` : left <= 0 ? `Happy New Year ${year}!`
    : `${year} in ${days > 0 ? `${days} ${days === 1 ? "day" : "days"} ` : ""}${two(Math.floor(left / 3600) % 24)}:${two(Math.floor(left / 60) % 60)}:${two(left % 60)}`;
  return <p role="timer" aria-live="off" className="inline-block rounded-full bg-lime px-5 py-2 text-lg font-extrabold tabular-nums text-ink">{words}</p>;
}
