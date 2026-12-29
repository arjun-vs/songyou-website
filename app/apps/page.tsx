import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { apps } from "@/lib/apps";
import { formatSize } from "@/lib/releases";

export const metadata: Metadata = {
  title: "Our apps",
  description: "The free Android apps of Lumo Labs: SongYou for music and Mimi Focus for study.",
  alternates: { canonical: "/apps" },
};

export default function AppsPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pb-32 pt-32 sm:px-8 sm:pt-40">
      <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-6xl">Our apps</h1>
      <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted">Free for Android. You download them here, and they tell you when a new version is ready.</p>
      <ul className="mt-14 divide-y divide-line border-y border-line">
        {apps.map((app) => (
          <li key={app.id} id={app.id} className="scroll-mt-28">
            <Link href={app.page} className="group grid gap-x-8 gap-y-5 py-10 sm:grid-cols-[88px_1fr_auto] sm:items-center">
              <Image src={app.icon} alt="" width={88} height={88} className="h-20 w-20" />
              <span>
                <span className="font-display text-2xl font-semibold transition-colors group-hover:text-lime">{app.name}</span>
                <span className="mt-2 block max-w-md text-pretty leading-relaxed text-muted">{app.description}</span>
                {app.releases[0] && <span className="mt-3 block text-sm tabular-nums text-muted">Version {app.releases[0].version} · {formatSize(app.releases[0].sizeBytes)}</span>}
              </span>
              <span className="inline-flex items-center gap-2 font-semibold transition-colors group-hover:text-lime">Open <ArrowRight className="h-4 w-4" aria-hidden /></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
