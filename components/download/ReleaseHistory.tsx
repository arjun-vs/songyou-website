import { formatDate, formatSize, type Release } from "@/lib/releases";

export default function ReleaseHistory({ releases }: { releases: Release[] }) {
  const [latest, ...previous] = releases;
  return (
    <section aria-labelledby="whats-new" className="mx-auto max-w-2xl">
      <h2 id="whats-new" className="text-3xl font-extrabold tracking-tight">What&apos;s new in {latest.version}</h2>
      <p className="mt-2 text-sm text-muted">{formatDate(latest.releasedOn)}</p>
      <ul className="mt-6 space-y-3">
        {latest.notes.map((note) => (
          <li key={note} className="flex gap-3 text-muted"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />{note}</li>
        ))}
      </ul>
      {previous.length > 0 && (
        <div className="mt-14">
          <h3 className="text-xl font-extrabold">Previous releases</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {previous.map((r) => (
              <li key={r.version} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <p className="font-bold">Version {r.version}</p>
                  <p className="text-sm text-muted">{formatDate(r.releasedOn)} · {formatSize(r.sizeBytes)}</p>
                </div>
                <a href={`/api/download?version=${encodeURIComponent(r.version)}`} className="rounded-full border border-line px-4 py-2 text-sm font-bold hover:border-lime/50 hover:text-lime">Download</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
