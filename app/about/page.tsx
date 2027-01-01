import type { Metadata } from "next";
import { JoinTelegram } from "@/components/community/JoinTelegram";
import { site } from "@/lib/config";
import { Reveal } from "@/components/shared/Reveal";
import Link from "next/link";
import { Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Who makes SongYou and Mimi Focus, how to support them, and how the apps and this site treat your privacy.",
  alternates: { canonical: "/about" },
};

/** Text for this page lives here; edit freely. */
const about = {
  vision: [
    "Most apps are built to keep you on your phone. Ours are built to do one thing well and then get out of the way: play the song you wanted, or keep the phone quiet while you study.",
    "Both apps carry the same small lime light, and one of them has a firefly.",
  ],
  maker: [
    "Lumo Labs is an independent developer from Kerala who wanted apps that feel personal, look good and run well on older phones too.",
    "SongYou grew out of the open-source Melo app and has been rebuilt with its own design and ideas. Mimi Focus was made from scratch, in Malayalam and English.",
  ],
};

/** The same points as Disclaimer and legal in the app's About SongYou. */
const disclaimer = [
  ["No music is hosted.", "SongYou has no servers holding music. It plays the files on your phone and streams from YouTube Music, which your phone reaches directly, with your own account if you sign in."],
  ["Spotify is metadata only.", "SongYou reads your Spotify library, playlists and recommendations. It never streams audio from Spotify; every Spotify track plays from its YouTube Music match."],
  ["Nothing is unlocked.", "SongYou does not unlock anything your account does not have. Downloads stay inside SongYou for offline listening."],
  ["Add-ons belong to their authors.", "SongYou does not run, host or vouch for any add-on."],
  ["Research, education and fair use.", "SongYou is made for personal research, educational and fair-use purposes. You are responsible for making sure the way you use it fits the copyright law where you live and the terms of the services you connect to, including YouTube’s Terms of Service."],
  ["No guarantees.", "Services can change without notice and stop a feature from working. SongYou is provided as is, without warranty, as set out in sections 15 and 16 of its licence."],
] as const;

export default function AboutPage() {
  return (
    <div className="px-5 pb-32 pt-32 sm:px-8 sm:pt-44">
      <section className="mx-auto max-w-2xl">
        <h1 className="text-balance font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">A small light from Kerala</h1>
        <p className="mt-8 text-pretty text-lg leading-relaxed text-muted sm:text-xl">
          Lumo Labs makes two free Android apps: SongYou for your music and Mimi Focus for your study time.
        </p>
      </section>

      <div className="mx-auto mt-20 max-w-2xl space-y-24">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight">Why we make them</h2>
          {about.vision.map((p) => <p key={p} className="mt-5 text-lg leading-relaxed text-muted">{p}</p>)}
        </Reveal>
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight">Who we are</h2>
          {about.maker.map((p) => <p key={p} className="mt-5 text-lg leading-relaxed text-muted">{p}</p>)}
        </Reveal>
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight">Support development</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">The apps have no ads and stay free. If one of them makes your day a little better, you can <Link href="/#treat" className="font-semibold text-text underline underline-offset-4 hover:text-lime">treat us to a chaya</Link>.</p>
        </Reveal>
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight">Contact</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">Questions, ideas or a bug to report? Write any time, or post it in our <JoinTelegram className="font-semibold text-text underline underline-offset-4 hover:text-lime">Telegram group</JoinTelegram>.</p>
          <a href={`mailto:${site.contactEmail}`} className="mt-6 inline-flex items-center gap-2 text-lg font-bold text-lime hover:underline">
            <Mail className="h-5 w-5" aria-hidden /> {site.contactEmail}
          </a>
        </Reveal>

        <section id="privacy" className="scroll-mt-28 border-t border-line pt-16">
          <h2 className="font-display text-2xl font-semibold">Privacy policy</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-muted">
            <p><strong className="text-text">SongYou.</strong> SongYou has no account of its own and no ads. Your name, languages, songs you love, likes, playlists and settings stay on your phone. SongYou asks for a permission only when you use something that needs it, such as reading music stored on your phone. If you choose to connect a service (for example YouTube Music, Spotify or Last.fm), SongYou talks to that service directly on your behalf, under that service&apos;s own privacy policy. To know how many people use SongYou, the app adds 1 to a total on this site once per half hour of listening, day, week and month. The message holds no id, name, device or listening, only &quot;one more&quot;, and we keep only the totals. Turn it off in SongYou with &quot;Count me in&quot;. After a big update SongYou may ask how you like it. Only if you tap Send, the answers you ticked go through this site into a Google Sheet of ours with the date, again without an id, name or device.</p>
            <p><strong className="text-text">Mimi Focus.</strong> Mimi has no account, no ads and no analytics. Your name, goals, topics and sessions stay on your phone. With the Accessibility permission Mimi sees which app is open, so that it can block the ones you chose, and reads the channel of an open YouTube video if you use study channels. It does not save or send what is on your screen. With Usage access it reads how long apps were open, to show your average and count your limits. A backup goes only where you put it, locked with your recovery code. Mimi goes online for two things: to look for a new version on this site, and to ask YouTube which channel a link you pasted belongs to. More in the <Link href="/mimi-focus/privacy" className="text-lime hover:underline">privacy policy of Mimi Focus</Link>.</p>
            <p><strong className="text-text">Testers.</strong> If you sign up to test an app, we save your email address, your name if you give it, and whether you joined. We give the address to Google Play, so that it lets you in, and use it only to write to you about the test. We delete it when the test is over, or earlier when you ask.</p>
            <p><strong className="text-text">This website.</strong> To count visits and downloads, the site records which page was opened, the site you came from, your country, and an anonymous id. The id is made from your connection and browser mixed with a secret that changes every day, so it can&apos;t identify you and can&apos;t follow you from one day to the next. Your IP address is not stored, and the site sets no tracking cookies.</p>
            <p><strong className="text-text">Support payments</strong> go through your own UPI app. This site never sees payment details.</p>
            <p><strong className="text-text">Telegram group.</strong> Joining is up to you and happens in Telegram, under its own privacy policy. Other members see your Telegram name and what you post there.</p>
            <p>Questions about privacy: <a className="text-lime hover:underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.</p>
          </div>
        </section>

        <section id="terms" className="scroll-mt-28 border-t border-line pt-16">
          <h2 className="font-display text-2xl font-semibold">Terms</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-muted">
            <p>SongYou and Mimi Focus are free to download and use. They are provided as is, without warranty of any kind.</p>
            <p>Music you play through SongYou comes from the services and files you choose. Use them within their terms and the law where you live.</p>
            <p>Get our apps only from this site, or from Google Play when we link to it. Copies from anywhere else may have been changed.</p>
            <p>The screenshots on this site play &ldquo;Heroes Tonight&rdquo; by Janji &amp; Johnning, released by NoCopyrightSounds (NCS), free to use with credit.</p>
          </div>
        </section>

        <section id="disclaimer" className="scroll-mt-28 border-t border-line pt-16">
          <h2 className="font-display text-2xl font-semibold">SongYou: disclaimer and legal</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-muted">
            <p>SongYou is an independent, community-built player. It is not affiliated with, endorsed by or connected to Spotify, Google, YouTube, JioSaavn, Last.fm or any of their parent companies.</p>
            {disclaimer.map(([title, text]) => (
              <p key={title}><strong className="text-text">{title}</strong> {text}</p>
            ))}
            <p className="text-sm">Third-party names and marks belong to their owners.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
