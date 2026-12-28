import type { Metadata } from "next";
import { site } from "@/lib/config";
import { Reveal } from "@/components/shared/Reveal";
import { CoffeeButton } from "@/components/shared/CoffeeButton";
import { Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Why SongYou exists, who makes it, how to support it, and how the app and this site treat your privacy.",
  alternates: { canonical: "/about" },
};

/** Text for this page lives here; edit freely. */
const about = {
  vision: [
    "Most music apps are built to keep you scrolling. SongYou is built to get you to the song you want, and then get out of the way.",
    "It learns from what you tell it, the languages you listen in and the songs you love, and from what you played last. Not from tracking you.",
  ],
  maker: [
    "SongYou is made by an independent developer from Kerala, who wanted a music player that felt personal, looked good, and ran smoothly even on older phones.",
    "It is free to use, with no ads. It grew out of the open-source Melo app and has been rebuilt with its own design, its own name and its own ideas.",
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
      <section className="relative isolate mx-auto max-w-4xl text-center">
        <div aria-hidden className="glow absolute left-1/2 top-1/2 -z-10 h-[520px] w-[620px] -translate-x-1/2 -translate-y-1/2 opacity-70" />
        <Reveal>
          <h1 className="text-balance text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">Music deserves a better experience.</h1>
          <p className="mx-auto mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">
            SongYou was created with a simple idea: make everyday music listening more enjoyable through a thoughtful, intuitive experience.
          </p>
        </Reveal>
      </section>

      <div className="mx-auto mt-32 max-w-2xl space-y-24">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight">Our vision</h2>
          {about.vision.map((p) => <p key={p} className="mt-5 text-lg leading-relaxed text-muted">{p}</p>)}
        </Reveal>
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight">Built with passion</h2>
          {about.maker.map((p) => <p key={p} className="mt-5 text-lg leading-relaxed text-muted">{p}</p>)}
        </Reveal>
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight">Support development</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">SongYou has no ads and sells nothing. If it makes your day a little better, a coffee keeps it going.</p>
          <div className="mt-7"><CoffeeButton /></div>
        </Reveal>
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight">Contact</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">Questions, ideas or a bug to report? Write any time.</p>
          <a href={`mailto:${site.contactEmail}`} className="mt-6 inline-flex items-center gap-2 text-lg font-bold text-lime hover:underline">
            <Mail className="h-5 w-5" aria-hidden /> {site.contactEmail}
          </a>
        </Reveal>

        <section id="privacy" className="scroll-mt-28 border-t border-line pt-16">
          <h2 className="text-2xl font-extrabold">Privacy policy</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-muted">
            <p><strong className="text-text">The app.</strong> SongYou has no account of its own and no ads. Your name, languages, songs you love, likes, playlists and settings stay on your phone. SongYou asks for a permission only when you use something that needs it, such as reading music stored on your phone. If you choose to connect a service (for example YouTube Music, Spotify or Last.fm), SongYou talks to that service directly on your behalf, under that service&apos;s own privacy policy.</p>
            <p><strong className="text-text">This website.</strong> To count visits and downloads, the site records which page was opened, the site you came from, your country, and an anonymous id. The id is made from your connection and browser mixed with a secret that changes every day, so it can&apos;t identify you and can&apos;t follow you from one day to the next. Your IP address is not stored, and the site sets no tracking cookies.</p>
            <p><strong className="text-text">Support payments</strong> go through your own UPI app. This site never sees payment details.</p>
            <p>Questions about privacy: <a className="text-lime hover:underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.</p>
          </div>
        </section>

        <section id="terms" className="scroll-mt-28 border-t border-line pt-16">
          <h2 className="text-2xl font-extrabold">Terms</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-muted">
            <p>SongYou is free to download and use. It is provided as is, without warranty of any kind.</p>
            <p>Music you play through SongYou comes from the services and files you choose. Use them within their terms and the law where you live.</p>
            <p>Download SongYou only from this site. Copies from anywhere else may have been changed.</p>
            <p>The screenshots on this site play &ldquo;Heroes Tonight&rdquo; by Janji &amp; Johnning, released by NoCopyrightSounds (NCS), free to use with credit.</p>
          </div>
        </section>

        <section id="disclaimer" className="scroll-mt-28 border-t border-line pt-16">
          <h2 className="text-2xl font-extrabold">Disclaimer and legal</h2>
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
