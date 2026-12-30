import type { Metadata } from "next";
import Link from "next/link";
import { isAdmin } from "@/lib/auth";
import { loadUse } from "@/lib/usage";
import { loadStats, RANGES, type Range } from "@/lib/stats";
import OverviewCards from "@/components/analytics/OverviewCards";
import { DownloadChart, TrafficChart } from "@/components/analytics/Charts";
import Testers from "@/components/analytics/Testers";
import { loadTesters } from "@/lib/testers";
import RankList from "@/components/analytics/RankList";
import { Wordmark } from "@/components/shared/Wordmark";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false, follow: false } };

const PAGE_NAMES: Record<string, string> = {
  "/": "Home", "/apps": "Our apps", "/songyou": "SongYou", "/mimi-focus": "Mimi Focus", "/mimi-focus/testers": "Mimi testers", "/mimi-focus/privacy": "Mimi privacy", "/about": "About", "/download": "Download (old page)",
};

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ range?: string; error?: string }> }) {
  const { range: asked, error } = await searchParams;
  if (!(await isAdmin())) return <Login error={error} />;
  const range: Range = asked && asked in RANGES ? (asked as Range) : "30d";
  let stats, use, testers;
  try {
    [stats, use, testers] = await Promise.all([loadStats(range), loadUse("songyou"), loadTesters()]);
  } catch (e) {
    console.error(e);
    return <Shell><p className="rounded-2xl border border-line bg-surface p-6 text-muted">The analytics database can&apos;t be reached right now. Check DATABASE_URL.</p></Shell>;
  }
  return (
    <Shell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold">Dashboard</h1>
        <nav className="flex flex-wrap gap-1 rounded-full border border-line bg-surface p-1" aria-label="Period">
          {(Object.keys(RANGES) as Range[]).map((key) => (
            <Link key={key} href={`/admin?range=${key}`} aria-current={key === range ? "page" : undefined}
              className={`rounded-full px-3 py-1.5 text-xs font-bold ${key === range ? "bg-lime text-ink" : "text-muted hover:text-text"}`}>
              {RANGES[key]}
            </Link>
          ))}
        </nav>
      </div>
      <section className="mt-6 rounded-2xl border border-line bg-surface p-5">
        <h2 className="text-sm font-bold">People using SongYou</h2>
        <dl className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {([["Listening now", use.now], ["Today", use.day], ["This week", use.week], ["This month", use.month]] as const).map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-xs text-muted">{label}</dt>
              <dd className={`text-3xl font-extrabold tabular-nums ${label === "Listening now" ? "text-lime" : ""}`}>{value.toLocaleString("en-IN")}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-muted">Counted from version 0.1.6 on, without any id. &quot;Listening now&quot; is music played in the last half hour, and the numbers move every half hour. Days start at 5:30 am India time. People who are offline or turned the count off are missing.</p>
      </section>
      <Testers testers={testers} />
      <div className="mt-6"><OverviewCards stats={stats} rangeLabel={RANGES[range]} /></div>
      <section className="mt-6 rounded-2xl border border-line bg-surface p-5">
        <h2 className="text-sm font-bold">Visits per day</h2>
        <div className="mt-4"><TrafficChart daily={stats.daily} /></div>
      </section>
      <section className="mt-6 rounded-2xl border border-line bg-surface p-5">
        <h2 className="text-sm font-bold">Download clicks per day</h2>
        <div className="mt-4"><DownloadChart daily={stats.daily} /></div>
      </section>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <RankList title="Popular pages" rows={stats.pages.map((p) => ({ label: PAGE_NAMES[p.path] ?? p.path, value: p.views }))} />
        <RankList title="Downloads by version" rows={stats.versions.map((v) => ({ label: v.version.includes(" ") ? v.version : `v${v.version}`, value: v.downloads }))} />
        <RankList title="Where visitors come from" rows={stats.sources.map((s) => ({ label: s.source, value: s.visitors }))} />
        <RankList title="Countries" rows={stats.countries.map((c) => ({ label: c.country === "??" ? "Unknown" : c.country, value: c.visitors }))} />
      </div>
      <p className="mt-6 text-xs text-muted">Support button taps: {stats.support.toLocaleString("en-IN")} ({RANGES[range].toLowerCase()}). Bots and repeated requests are not counted.</p>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-8 sm:px-8">
      <div className="mb-10 flex items-center justify-between">
        <Wordmark />
        <form action="/api/admin/logout" method="post"><button className="rounded-full border border-line px-4 py-2 text-sm text-muted hover:text-text">Sign out</button></form>
      </div>
      {children}
    </div>
  );
}

function Login({ error }: { error?: string }) {
  return (
    <div className="flex min-h-dvh items-center justify-center px-5">
      <form action="/api/admin/login" method="post" className="w-full max-w-sm rounded-3xl border border-line bg-surface p-8">
        <Wordmark />
        <h1 className="mt-6 text-xl font-extrabold">Dashboard</h1>
        <label htmlFor="password" className="mt-6 block text-sm text-muted">Password</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" maxLength={200}
          className="mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3 text-text outline-none focus:border-lime" />
        {error && <p className="mt-3 text-sm text-red-300" role="alert">{error === "wait" ? "Too many tries. Wait 15 minutes." : "That password isn't right."}</p>}
        <button className="mt-6 w-full rounded-full bg-lime px-6 py-3 font-bold text-ink">Sign in</button>
      </form>
    </div>
  );
}
