import type { Metadata } from "next";
import Image from "next/image";
import { Download } from "lucide-react";
import { DownloadSection } from "@/components/apps/DownloadSection";
import { Button } from "@/components/shared/Button";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { Reveal } from "@/components/shared/Reveal";
import { findApp } from "@/lib/apps";

const app = findApp("mimi-focus")!;

export const metadata: Metadata = {
  title: app.name,
  description: app.description,
  alternates: { canonical: "/mimi-focus" },
};

export const revalidate = 300;

/** Only what the app really does. */
const features = [
  {
    title: "Reels and Shorts wait outside",
    text: "Choose the apps that pull you away. While you focus, Mimi closes them and tells you how long is left. In a real emergency you can still leave.",
    image: "/screenshots/mimi-shorts.webp",
    alt: "Mimi's block screen: no Shorts right now, 46 minutes until unlocked",
  },
  {
    title: "YouTube, only for your teachers",
    text: "Paste the link of a video you learn from and its channel goes on your study list. During a session those videos play, and the rest of YouTube's videos stay shut.",
    image: "/screenshots/mimi-blocked.webp",
    alt: "Mimi stops a video: this channel isn't on your study list",
  },
  {
    title: "See where the year goes",
    text: "Tell Mimi how long you are on your phone. Each dot is one day of your year, and Mimi shows you how many you could win back.",
    image: "/screenshots/mimi-reality.webp",
    alt: "68 days a year go to your phone, shown as dots",
  },
  {
    title: "മലയാളത്തിലും, in English too",
    text: "Pick the language on the first screen. Mimi talks to you in it, kindly. Missed a day? No shame, you start again together.",
    image: "/screenshots/mimi-language.webp",
    alt: "Mimi asks which language to talk in: Malayalam or English",
  },
];

export default function MimiPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden px-5 pt-32 sm:px-8 sm:pt-40">
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1.15fr_1fr]">
          <div className="pb-4 md:pb-24">
            <h1 className="text-balance font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">Study with a firefly by your side</h1>
            <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted">
              Mimi glows brighter the longer you focus, and keeps Reels, Shorts and other distractions shut until your time is up.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#download"><Download className="h-4.5 w-4.5" aria-hidden /> Get Mimi Focus</Button>
              <Button href="#features" variant="ghost">See what Mimi does</Button>
            </div>
            <p className="mt-5 text-sm text-muted">Free for Android 8 and newer · No account, no ads</p>
          </div>
          <div className="relative mx-auto h-[440px] w-[270px] mt-20 sm:h-[560px] sm:w-[310px] md:mt-16">
            <Image src="/apps/mimi.svg" alt="Mimi, a small firefly" width={150} height={150} priority className="absolute -top-[104px] left-1/2 z-10 h-[150px] w-[150px] -translate-x-1/2" />
            <PhoneMockup src="/screenshots/mimi-home.webp" alt="Mimi Focus Home: today's goal, your subjects and the start button" priority />
          </div>
        </div>
      </section>

      <section id="features" aria-label="What Mimi does" className="scroll-mt-20 border-t border-line px-5 py-20 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-6xl space-y-24 sm:space-y-32">
          {features.map((f, i) => (
            <Reveal key={f.title} className="grid items-center gap-10 md:grid-cols-2 md:gap-20">
              <div className={`max-w-md ${i % 2 ? "md:order-2" : "md:justify-self-end"}`}>
                <h2 className="text-balance font-display text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl">{f.title}</h2>
                <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">{f.text}</p>
              </div>
              <div className={`mx-auto h-[440px] w-[250px] overflow-hidden ${i % 2 ? "md:mr-0" : "md:ml-0"}`}>
                <PhoneMockup src={f.image} alt={f.alt} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-line px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-8 sm:grid-cols-[auto_1fr] sm:gap-14">
          <Image src="/apps/mimi-happy.svg" alt="" width={160} height={160} className="h-40 w-40" />
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">What you tell Mimi stays on your phone</h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">
              Your name, goals and sessions are saved only there. Backups are free and locked with your own recovery code. Mimi goes online for two things: to look for a new version, and to ask YouTube which channel a link you pasted belongs to.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight">Mimi wants to get onto Google Play</h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">Google asks for 12 people who test the app for 14 days first. Will you be one of them?</p>
          </div>
          <Button href="/mimi-focus/testers">Become a tester</Button>
        </div>
      </section>

      <DownloadSection app={app} installNote="If Android won't let you switch on Mimi's Accessibility permission, open App info for Mimi Focus, tap the three dots and choose Allow restricted settings" />
    </>
  );
}
