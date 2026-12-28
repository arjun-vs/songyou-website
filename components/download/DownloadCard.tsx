import Image from "next/image";
import { Download } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/shared/Button";
import Counts from "@/components/shared/Counts";
import { site } from "@/lib/config";
import { assetUrl, formatDate, formatSize, type Release } from "@/lib/releases";

export default function DownloadCard({ release }: { release: Release }) {
  const facts = [
    ["Version", release.version],
    ["Size", formatSize(release.sizeBytes)],
    ["Works on", release.minAndroid],
    ["Released", formatDate(release.releasedOn)],
  ];
  return (
    <div className="relative isolate mx-auto max-w-2xl text-center">
      <div aria-hidden className="glow absolute left-1/2 top-16 -z-10 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2" />
      <Image src="/logo.svg" alt="SongYou app icon" width={112} height={112} className="mx-auto h-28 w-28 drop-shadow-[0_20px_50px_rgba(215,244,91,0.25)]" priority />
      <h1 className="mt-8 font-script text-6xl leading-none sm:text-7xl">Song<span className="text-lime">You</span></h1>
      <p className="mx-auto mt-5 max-w-md text-pretty text-lg text-muted">{site.description}</p>
      <dl className="mx-auto mt-10 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-4">
        {facts.map(([label, value]) => (
          <div key={label} className="bg-ink-2 px-4 py-5">
            <dt className="text-xs uppercase tracking-[0.16em] text-muted">{label}</dt>
            <dd className="mt-1.5 text-sm font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <Counts className="mt-8" />
      <div className="mt-10">
        {assetUrl(release) ? (
          <Button href="/api/download" className="min-h-14 px-10 text-base"><Download className="h-5 w-5" aria-hidden /> Download APK</Button>
        ) : (
          <p className="mx-auto max-w-md rounded-2xl border border-line bg-surface px-6 py-4 text-muted" role="status">
            The download link is on its way. Check back soon.
          </p>
        )}
      </div>
      <p className="mt-5 text-sm text-muted">
        By downloading SongYou, you agree to our <Link href="/about#terms" className="underline decoration-line underline-offset-4 hover:text-lime">terms</Link> and{" "}
        <Link href="/about#privacy" className="underline decoration-line underline-offset-4 hover:text-lime">privacy policy</Link>.
      </p>
    </div>
  );
}
