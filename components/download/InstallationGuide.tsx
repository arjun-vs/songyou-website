const steps = [
  "Download the APK.",
  "Open the downloaded file from your notifications or your Downloads folder.",
  "If Android asks, allow your browser to install apps from this source. Only do this for files you trust.",
  "Tap Install and wait for it to finish.",
  "Open SongYou and enjoy.",
];

export default function InstallationGuide() {
  return (
    <section aria-labelledby="install" className="mx-auto max-w-2xl">
      <details className="group rounded-3xl border border-line bg-ink-2 open:bg-surface">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-lg font-extrabold">
          <span id="install">How to install</span>
          <span aria-hidden className="text-2xl text-lime transition group-open:rotate-45">+</span>
        </summary>
        <ol className="space-y-4 px-6 pb-6">
          {steps.map((step, i) => (
            <li key={step} className="flex gap-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime/15 text-sm font-bold text-lime">{i + 1}</span>
              <span className="pt-0.5 text-muted">{step}</span>
            </li>
          ))}
        </ol>
        <p className="mx-6 mb-6 rounded-2xl bg-white/5 p-4 text-sm leading-relaxed text-muted">
          SongYou isn&apos;t on Google Play yet, so Android may show a warning for an app installed from outside the Play Store. That is normal for apps downloaded
          from a website. Download SongYou only from this site, and keep Google Play Protect switched on.
        </p>
      </details>
    </section>
  );
}
