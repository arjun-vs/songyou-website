import { appCounts, formatCount } from "@/lib/counts";

/** "1,204 visitors · 318 downloads so far", from the site's own analytics. Hidden if the numbers can't be read. */
export async function AppCounts({ app, className = "" }: { app: { id: string; page: string }; className?: string }) {
  const counts = await appCounts(app);
  if (!counts) return null;
  return (
    <p className={`text-sm text-muted ${className}`}>
      <Count value={counts.visitors} label="visitor" /> · <Count value={counts.downloads} label="download" /> so far
    </p>
  );
}

function Count({ value, label }: { value: number; label: string }) {
  return <><span className="font-semibold tabular-nums text-text">{formatCount(value)}</span> {value === 1 ? label : `${label}s`}</>;
}
