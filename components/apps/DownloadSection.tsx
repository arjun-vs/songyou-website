import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { DownloadCount } from "@/components/shared/Counts";
import type { AppInfo } from "@/lib/apps";
import { site } from "@/lib/config";
import { assetUrl, formatDate, formatSize } from "@/lib/releases";

/** Everything needed to get an app: the button, its facts, what's new, older versions and the install steps. */
export function DownloadSection({ app, installNote }: { app: AppInfo; installNote?: string }) {
  const [latest, ...previous] = app.releases;
  const steps = [
    "Download the APK and open it from your notifications or your Downloads folder",
    "If Android asks, allow your browser to install apps. Only do this for files you trust",
    `Tap Install, then open ${app.name}`,
    ...(installNote ? [installNote] : []),
  ];
  const facts = [
    ["Version", latest.version],
    ["Size", formatSize(latest.sizeBytes)],
    ["Released", formatDate(latest.releasedOn)],
    ["Works on", latest.minAndroid],
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    operatingSystem: "Android",
    softwareVersion: latest.version,
    fileSize: formatSize(latest.sizeBytes),
    datePublished: latest.releasedOn,
    downloadUrl: `${site.url}/api/download?app=${app.id}`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  };
  return (
    <section id="download" className="scroll-mt-20 border-t border-line bg-ink-2 px-5 py-20 sm:px-8 sm:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <div>
          <Image src={app.icon} alt="" width={72} height={72} className="h-18 w-18" />
          <h2 className="mt-6 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Get {app.name}</h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-3 text-[15px]">
                <dt className="text-muted">{label}</dt>
                <dd className="tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            {assetUrl(latest) ? (
              <Button href={`/api/download?app=${app.id}`}><Download className="h-4.5 w-4.5" aria-hidden /> Download APK</Button>
            ) : (
              <p className="rounded-xl border border-line bg-surface px-5 py-3 text-muted" role="status">The download is on its way. Check back soon.</p>
            )}
            <DownloadCount app={app.id} />
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            By downloading {app.name} you agree to the <Link href="/about#terms" className="underline underline-offset-4 hover:text-lime">terms</Link> and{" "}
            <Link href="/about#privacy" className="underline underline-offset-4 hover:text-lime">privacy policy</Link>.
          </p>
        </div>
        <div className="space-y-12">
          <div>
            <h3 className="font-display text-2xl font-semibold">What&apos;s new in {latest.version}</h3>
            <ul className="mt-4 space-y-3 text-muted">
              {latest.notes.map((note) => <li key={note} className="border-l-2 border-line pl-4 leading-relaxed">{note}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-2xl font-semibold">How to install</h3>
            <ol className="mt-4 space-y-3 text-muted">
              {steps.map((step, i) => (
                <li key={step} className="flex gap-4 leading-relaxed"><span className="w-4 shrink-0 tabular-nums text-text">{i + 1}</span>{step}</li>
              ))}
            </ol>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              {app.name} isn&apos;t on Google Play yet, so Android or Play Protect may show a warning. That is normal for an app from a website. Get it only from this site.
            </p>
          </div>
          {previous.length > 0 && (
            <details>
              <summary className="cursor-pointer font-semibold hover:text-lime">Older versions</summary>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {previous.map((r) => (
                  <li key={r.version} className="flex items-center justify-between gap-4 py-3 text-[15px]">
                    <span className="tabular-nums">{r.version} <span className="text-muted">· {formatDate(r.releasedOn)}</span></span>
                    {assetUrl(r) && <a href={`/api/download?app=${app.id}&version=${encodeURIComponent(r.version)}`} className="font-semibold hover:text-lime">Download</a>}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </section>
  );
}
