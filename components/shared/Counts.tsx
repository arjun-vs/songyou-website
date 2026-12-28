import { Download, Users } from "lucide-react";
import { formatCount, publicCounts } from "@/lib/counts";

/** "1,204 visitors · 318 downloads", from the site's own analytics. Hidden if the numbers can't be read. */
export default async function Counts({ className = "" }: { className?: string }) {
  const counts = await publicCounts();
  if (!counts) return null;
  const items = [
    { icon: Users, value: counts.visitors, label: counts.visitors === 1 ? "visitor" : "visitors" },
    { icon: Download, value: counts.downloads, label: counts.downloads === 1 ? "download" : "downloads" },
  ];
  return (
    <ul className={`flex flex-wrap items-center justify-center gap-3 ${className}`} aria-label="SongYou so far">
      {items.map(({ icon: Icon, value, label }) => (
        <li key={label} className="flex items-center gap-2 rounded-full border border-line bg-ink-2 px-4 py-2 text-sm">
          <Icon className="h-4 w-4 text-lime" aria-hidden />
          <span className="font-bold tabular-nums">{formatCount(value)}</span>
          <span className="text-muted">{label}</span>
        </li>
      ))}
    </ul>
  );
}
