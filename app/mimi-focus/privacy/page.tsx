import type { Metadata } from "next";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy policy of Mimi Focus",
  description: "What Mimi Focus reads on your phone, when it goes online, and how to delete your data.",
  alternates: { canonical: "/mimi-focus/privacy" },
};

/** The privacy policy linked on Google Play. Keep it true for both the Play version and the one from this site. */
const sections: { title: string; points: [string, string][] }[] = [
  {
    title: "What stays on your phone",
    points: [
      ["What you enter.", "Your name, goals, topics, plans and settings, and your study sessions."],
      ["Accessibility service.", "With your consent, Mimi sees which app is open and where the feed is in apps you chose to block, so that she can show the block screen. If you use study channels, she reads the channel of the open YouTube video. This is not saved and not sent."],
      ["Usage access.", "With your permission, Mimi reads how long apps were open, to show your average and to count daily limits."],
      ["List of apps.", "Mimi reads which apps can be opened on your phone, so that you can choose what to block."],
    ],
  },
  {
    title: "When Mimi goes online",
    points: [
      ["Study channels.", "If you paste a YouTube link, Mimi asks YouTube which channel the video belongs to. YouTube receives the link and, as with every internet request, your IP address. Google's privacy policy applies to it."],
      ["Updates.", "The version from this site also asks this site whether there is a new version. The request names only the app. The Google Play version does not do this."],
    ],
  },
  {
    title: "What you send yourself",
    points: [
      ["Backup file.", "You choose where it goes. It is encrypted with your recovery code. Without the code nobody can open it, including us."],
      ["Reports.", "A bug report or request opens in your own email app. You see the text, the phone details and the attachments before you send it. We use it only to answer you and to fix the app, and delete it when you ask."],
    ],
  },
  {
    title: "Deleting your data",
    points: [
      ["On your phone.", "Uninstalling the app removes its data. In the version from this site, switch off uninstall protection first if you turned it on. Delete backup files where you saved them."],
    ],
  },
];

export default function MimiPrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 pb-32 pt-32 sm:px-8 sm:pt-44">
      <h1 className="text-balance font-display text-4xl font-semibold tracking-tight sm:text-5xl">Privacy policy of Mimi Focus</h1>
      <p className="mt-4 text-sm text-muted">Last updated: 30 December 2026</p>
      <p className="mt-8 leading-relaxed text-muted">
        Mimi Focus is a study timer by {site.name} that blocks distracting apps. It has no account, no ads and no analytics. We run no server that receives your study data.
      </p>
      {sections.map(({ title, points }) => (
        <section key={title} className="mt-12">
          <h2 className="font-display text-2xl font-semibold">{title}</h2>
          {points.map(([name, text]) => <p key={name} className="mt-4 leading-relaxed text-muted"><strong className="text-text">{name}</strong> {text}</p>)}
        </section>
      ))}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold">Changes and contact</h2>
        <p className="mt-4 leading-relaxed text-muted">Changes are published on this page with a new date. Questions: <a className="text-lime hover:underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.</p>
      </section>
    </article>
  );
}
