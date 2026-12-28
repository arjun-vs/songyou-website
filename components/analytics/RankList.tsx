/** A short ranked list with a bar behind each row. */
export default function RankList({ title, rows }: { title: string; rows: { label: string; value: number; note?: string }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <section className="rounded-2xl border border-line bg-surface p-5">
      <h3 className="text-sm font-bold">{title}</h3>
      {rows.length === 0 ? <p className="mt-4 text-sm text-muted">Nothing yet.</p> : (
        <ul className="mt-4 space-y-2">
          {rows.map((r) => (
            <li key={r.label} className="relative overflow-hidden rounded-lg px-3 py-2 text-sm">
              <span aria-hidden className="absolute inset-y-0 left-0 rounded-lg bg-lime/12" style={{ width: `${(r.value / max) * 100}%` }} />
              <span className="relative flex justify-between gap-3">
                <span className="truncate">{r.label}</span>
                <span className="tabular-nums text-muted">{r.value.toLocaleString("en-IN")}{r.note ? ` · ${r.note}` : ""}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
