import type { Metadata } from "next";
import Image from "next/image";
import { Download } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { apps, type AppInfo } from "@/lib/apps";
import { assetUrl, formatDate, formatSize } from "@/lib/releases";

export const metadata: Metadata = {
  title: "Our apps",
  description: "Free Android apps from the maker of SongYou: SongYou for music and Mimi Focus for study.",
  alternates: { canonical: "/apps" },
};

export default function AppsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-32 pt-32 sm:px-8 sm:pt-40">
      <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Our apps</h1>
      <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted">
        Free Android apps, made with love in Kerala. Download them here; they tell you when a new version is ready.
      </p>
      <ul className="mt-14 divide-y divide-line border-y border-line">
        {apps.map((app) => (
          <AppRow key={app.id} app={app} />
        ))}
      </ul>
    </div>
  );
}

function AppRow({ app }: { app: AppInfo }) {
  const release = app.releases[0];
  const ready = release && assetUrl(release) !== null;
  return (
    <li id={app.id} className="scroll-mt-28 py-12">
      <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
        <Image src={app.icon} alt="" width={88} height={88} className="h-[88px] w-[88px] shrink-0" />
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-extrabold tracking-tight">{app.name}</h2>
          <p className="mt-1 font-semibold text-lime">{app.tagline}</p>
          <p className="mt-4 text-pretty leading-relaxed text-muted">{app.description}</p>
          <ul className="mt-5 space-y-2">
            {app.points.map((point) => (
              <li key={point} className="flex gap-3 text-muted">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            {ready ? (
              <Button href={`/api/download?app=${app.id}`}>
                <Download className="h-5 w-5" aria-hidden /> Download {app.name}
              </Button>
            ) : (
              <p className="rounded-2xl border border-line bg-surface px-5 py-3 text-muted" role="status">
                The download is on its way. Check back soon.
              </p>
            )}
            {ready && (
              <p className="text-sm text-muted">
                Version {release.version} · {formatSize(release.sizeBytes)} · {release.minAndroid}
              </p>
            )}
          </div>
          {release && (
            <details className="mt-6">
              <summary className="cursor-pointer text-sm font-bold hover:text-lime">What&apos;s new in {release.version}</summary>
              <p className="mt-3 text-sm text-muted">{formatDate(release.releasedOn)}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
                {release.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </li>
  );
}
