"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Download, ArrowDown } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
import ListeningNow from "@/components/songyou/ListeningNow";

export default function Hero({ version, newYear }: { version?: string; newYear?: number | null }) {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const } };
  return (
    <section className="relative isolate overflow-hidden pt-28 sm:pt-36">
      <div aria-hidden className="glow absolute left-1/2 top-[38%] -z-10 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 sm:h-[820px] sm:w-[820px]" />
      <div aria-hidden className="arc absolute inset-x-[-30%] bottom-0 -z-10 h-[46%] sm:inset-x-[-10%]" />
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
        <motion.p {...rise(0)} className="font-script text-2xl text-lime sm:text-3xl">SongYou</motion.p>
        <motion.h1 {...rise(0.08)} className="mx-auto mt-3 max-w-3xl text-balance text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
          Music feels better with SongYou.
        </motion.h1>
        <motion.p {...rise(0.16)} className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">
          Discover a beautiful music experience designed around the way you listen.
        </motion.p>
        <motion.div {...rise(0.24)} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="#download"><Download className="h-5 w-5" aria-hidden /> Download SongYou</Button>
          <Button href="#discover" variant="ghost">Explore SongYou <ArrowDown className="h-4 w-4" aria-hidden /></Button>
        </motion.div>
        {version && <motion.p {...rise(0.3)} className="mt-4 text-sm text-muted">Free for Android · Version {version}</motion.p>}
        {newYear && <motion.p {...rise(0.34)} className="mt-3"><a href="#new-year" className="font-bold text-lime underline-offset-4 hover:underline">A New Year surprise is waiting</a></motion.p>}
        <ListeningNow />
        <motion.div {...(reduce ? {} : { initial: { opacity: 0, y: 60 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] } })}
          className="mx-auto mt-14 w-[68vw] max-w-[300px] pb-16 sm:mt-16 sm:pb-24">
          <PhoneMockup src="/screenshots/home.webp" alt="SongYou Home screen" priority />
        </motion.div>
      </div>
    </section>
  );
}
