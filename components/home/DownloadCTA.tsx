import { Download } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { Reveal } from "@/components/shared/Reveal";
import Counts from "@/components/shared/Counts";
import { assetUrl, latestRelease, formatSize } from "@/lib/releases";

export default function DownloadCTA() {
  const release = latestRelease();
  return (
    <section className="px-5 py-24 sm:px-8 sm:py-32">
      <Reveal className="relative isolate mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] border border-line bg-surface px-6 py-16 text-center sm:px-16 sm:py-20">
        <div aria-hidden className="glow absolute left-1/2 top-full -z-10 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2" />
        <h2 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">Ready to experience SongYou?</h2>
        <p className="mx-auto mt-5 max-w-lg text-pretty text-lg text-muted">Get SongYou on your Android device and discover a better way to enjoy music.</p>
        <div className="mt-9"><Button href={release && assetUrl(release) ? "/api/download" : "/download"}><Download className="h-5 w-5" aria-hidden /> Download APK</Button></div>
        <p className="mt-5 text-sm text-muted">
          Free to download. Made with love from Kerala.
          {release && <> <span aria-hidden>·</span> v{release.version} <span aria-hidden>·</span> {formatSize(release.sizeBytes)}</>}
        </p>
        <Counts className="mt-6" />
      </Reveal>
    </section>
  );
}
