import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { CoffeeButton } from "@/components/shared/CoffeeButton";
import { CarMockup, PhoneMockup } from "@/components/shared/PhoneMockup";
import { apps } from "@/lib/apps";
import { formatDate } from "@/lib/releases";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const promises = [
  ["Free, without ads", "Both apps are free to download and use. If one makes your day better, you can buy us a coffee."],
  ["No account with us", "There is nothing to sign up for. Your names, goals, likes and settings are saved on your phone."],
  ["Updates from here", "The apps look for new versions on this site, and install only a file that is signed with our key."],
];

/** Fireflies over the water: left, top, and how late each one starts. */
const fireflies = [["46%", "58%", "0s"], ["52%", "70%", "-3s"], ["8%", "74%", "-5s"], ["33%", "82%", "-1.5s"], ["94%", "46%", "-4s"]];

export default function Home() {
  const news = apps
    .flatMap((app) => app.releases.map((release) => ({ app, release })))
    .sort((a, b) => b.release.releasedOn.localeCompare(a.release.releasedOn))
    .filter(({ app }, i, all) => all.findIndex((n) => n.app === app) === i);
  return (
    <>
      <section className="relative isolate overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/night.svg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-bottom" fetchPriority="high" />
        <div aria-hidden className="absolute inset-0 -z-10">
          {fireflies.map(([left, top, delay]) => <span key={left} className="firefly absolute" style={{ left, top, animationDelay: delay }} />)}
        </div>
        <div className="mx-auto grid max-w-[76rem] gap-14 px-5 pt-28 sm:px-8 md:h-[min(100dvh,860px)] md:min-h-[640px] md:grid-cols-[1.1fr_1fr] md:gap-8 md:pt-20">
          <div className="self-center md:pb-24">
            <h1 className="text-balance font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">One app for your music, one for your focus</h1>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-[#C3C0CA]">
              Lumo Labs makes small, free Android apps in Kerala. SongYou plays the songs you love. Mimi Focus keeps your phone quiet while you study.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/songyou">See SongYou</Button>
              <Button href="/mimi-focus" variant="ghost" className="bg-ink/50">See Mimi Focus</Button>
            </div>
          </div>
          <div className="relative mx-auto h-[400px] w-full max-w-[440px] self-end sm:h-[520px]">
            <Link href="/songyou" aria-label="SongYou" className="absolute left-0 top-16 block w-[48%] sm:top-20"><PhoneMockup src="/screenshots/player.webp" alt="SongYou's player" priority /></Link>
            <Link href="/mimi-focus" aria-label="Mimi Focus" className="absolute right-0 top-24 block w-[48%] sm:top-32">
              <Image src="/apps/mimi.svg" alt="" width={120} height={120} priority className="absolute -top-[66px] left-1/2 z-10 h-24 w-24 -translate-x-1/2 sm:-top-[83px] sm:h-[120px] sm:w-[120px]" />
              <PhoneMockup src="/screenshots/mimi-session.webp" alt="A Mimi Focus study session" priority />
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Our apps" className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-[1.35fr_1fr]">
          <Link href="/songyou" className="group relative flex min-h-[560px] flex-col overflow-hidden rounded-3xl border border-line bg-surface p-7 transition-colors hover:border-lime/40 sm:p-10">
            <PanelText icon="/logo.svg" name="SongYou" text="A music player that learns your languages and the songs you love, with lyrics line by line, moods, and your car's screen." />
            <div className="relative mt-10 flex-1">
              <div className="absolute left-0 top-10 w-[78%] max-w-[430px]"><CarMockup src="/screenshots/car-home.webp" alt="SongYou on a car screen" /></div>
              <div className="absolute right-0 top-0 w-[38%] max-w-[190px]"><PhoneMockup src="/screenshots/lyrics.webp" alt="Synced lyrics in SongYou" /></div>
            </div>
          </Link>
          <Link href="/mimi-focus" className="group relative flex min-h-[560px] flex-col overflow-hidden rounded-3xl border border-line bg-[#12161F] p-7 transition-colors hover:border-lime/40 sm:p-10">
            <PanelText icon="/apps/mimi-focus.svg" name="Mimi Focus" text="A study timer with a small firefly. While you focus, it keeps Reels, Shorts and the apps you choose closed. In Malayalam and English." />
            <div className="relative mt-10 flex-1">
              <div className="absolute left-1/2 top-0 w-[230px] -translate-x-1/2"><PhoneMockup src="/screenshots/mimi-blocked.webp" alt="Mimi stops a video that isn't on the study list" /></div>
            </div>
          </Link>
        </div>
      </section>

      <section className="border-t border-line px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="max-w-sm text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">Made small, on purpose</h2>
          <dl className="divide-y divide-line border-y border-line">
            {promises.map(([title, text]) => (
              <div key={title} className="grid gap-2 py-6 sm:grid-cols-[1fr_1.5fr] sm:gap-8">
                <dt className="text-lg font-semibold">{title}</dt>
                <dd className="text-pretty leading-relaxed text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-line bg-ink-2 px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Newest versions</h2>
          <ul className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {news.map(({ app, release }) => (
              <li key={app.id} className="border-t border-line pt-6">
                <p className="flex items-baseline justify-between gap-4"><span className="text-lg font-semibold">{app.name} {release.version}</span><span className="text-sm text-muted">{formatDate(release.releasedOn)}</span></p>
                <p className="mt-3 text-pretty leading-relaxed text-muted">{release.notes[0]}</p>
                <Link href={`${app.page}#download`} className="mt-4 inline-flex items-center gap-2 font-semibold hover:text-lime">Get it <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              </li>
            ))}
          </ul>
          <div className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-10">
            <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted">The apps are built with love and a lot of coffee. A cup keeps both of them going.</p>
            <CoffeeButton />
          </div>
        </div>
      </section>
    </>
  );
}

function PanelText({ icon, name, text }: { icon: string; name: string; text: string }) {
  return (
    <>
      <div className="flex items-center gap-4">
        <Image src={icon} alt="" width={48} height={48} className="h-12 w-12" />
        <h2 className="font-display text-3xl font-semibold tracking-tight transition-colors group-hover:text-lime">{name}</h2>
        <ArrowRight className="ml-auto h-5 w-5 text-muted transition-colors group-hover:text-lime" aria-hidden />
      </div>
      <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-muted">{text}</p>
    </>
  );
}
