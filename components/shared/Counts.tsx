import { formatCount, publicCounts } from "@/lib/counts";

/** "318 downloads", from the site's own analytics. Hidden at zero or if the numbers can't be read. */
export async function DownloadCount({ app, className = "" }: { app: string; className?: string }) {
  const counts = await publicCounts();
  const value = counts ? (app === "songyou" ? counts.songyou : counts.mimi) : 0;
  if (!value) return null;
  return <p className={`text-sm text-muted ${className}`}><span className="font-semibold tabular-nums text-text">{formatCount(value)}</span> {value === 1 ? "download" : "downloads"} so far</p>;
}
