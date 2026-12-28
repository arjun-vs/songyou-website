import type { Stats } from "@/lib/stats";

const fmt = (n: number) => n.toLocaleString("en-IN");

export default function OverviewCards({ stats, rangeLabel }: { stats: Stats; rangeLabel: string }) {
  const cards = [
    { label: "Page views", value: fmt(stats.views), note: rangeLabel },
    { label: "Unique visitors", value: fmt(stats.visitors), note: "One per person per day" },
    { label: "Download clicks", value: fmt(stats.downloads), note: rangeLabel },
    { label: "Completed downloads", value: stats.completed === null ? "n/a" : fmt(stats.completed), note: stats.completed === null ? "Not available for Drive files" : "All time, counted by GitHub" },
    { label: "Downloads today", value: fmt(stats.downloadsToday), note: "Download clicks" },
    { label: "This week", value: fmt(stats.downloadsWeek), note: "Last 7 days" },
    { label: "This month", value: fmt(stats.downloadsMonth), note: "Last 30 days" },
    { label: "Conversion", value: `${stats.conversion.toFixed(1)}%`, note: "Visitors who downloaded" },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map((c) => (
        <div key={c.label} className="rounded-2xl border border-line bg-surface p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{c.label}</p>
          <p className="mt-2 text-3xl font-extrabold tabular-nums">{c.value}</p>
          <p className="mt-1 text-xs text-muted">{c.note}</p>
        </div>
      ))}
    </div>
  );
}
