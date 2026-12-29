import "server-only";
import { db } from "./database";

/**
 * How many people use an app, kept as bare totals: "SongYou, 29 December: 41". The phone decides by
 * itself whether it was already counted, so no id, address, device or country is needed or stored.
 */
export const PERIODS = ["now", "day", "week", "month"] as const;
export type Period = (typeof PERIODS)[number];

const SLOT_MS = 30 * 60_000;

/** The running period's name, in UTC as the app counts. "now" is half an hour with music playing. */
export function periodKey(period: Period, at = Date.now()) {
  const day = new Date(at).toISOString().slice(0, 10);
  if (period === "now") return String(Math.floor(at / SLOT_MS));
  if (period === "day") return day;
  if (period === "month") return day.slice(0, 7);
  const weekday = (new Date(at).getUTCDay() + 6) % 7;
  return new Date(at - weekday * 86_400_000).toISOString().slice(0, 10);
}

type Use = { now: number; day: number; week: number; month: number };

/**
 * The database is free for about 400 running hours a month and runs on for 5 minutes after every
 * use, so each server writes at most twice per half hour: at once for the first message and the first listener of a slot,
 * and the rest wait in memory for the next one. A server put to sleep in between loses a few.
 */
const waiting = new Map<string, number>();
type Known = { wrote: string; heard: string; read: string; freshAt: number; listening: { slot: number; uses: number }[] };
const known = new Map<string, Known>();

/** Adds one to [asked] (nothing if empty) and gives how many listen now, and how many seconds old that is. COUNT_NOW=off stops the live count. */
export async function countUse(app: string, asked: Period[]): Promise<{ now: number; age: number }> {
  for (const period of asked) {
    if (period === "now" && process.env.COUNT_NOW === "off") continue;
    const row = `${app}|${period}|${periodKey(period)}`;
    waiting.set(row, (waiting.get(row) ?? 0) + 1);
  }
  const slot = periodKey("now");
  const state = known.get(app) ?? { wrote: "", heard: "", read: "", freshAt: Date.now(), listening: [] };
  known.set(app, state);
  // The first listener of a slot is written at once too, even when someone who only opened the app came before.
  const hears = asked.includes("now") && process.env.COUNT_NOW !== "off";
  const write = asked.length > 0 && (state.wrote !== slot || (hears && state.heard !== slot));
  if (hears) state.freshAt = Date.now();
  if (write || state.read !== slot) {
    const before = { wrote: state.wrote, heard: state.heard, read: state.read };
    state.read = slot;
    if (write) state.wrote = slot;
    if (write && hears) state.heard = slot;
    const rows = write ? [...waiting].filter(([row]) => row.startsWith(`${app}|`)) : [];
    rows.forEach(([row]) => waiting.delete(row));
    const query = await db().catch(() => null);
    try {
      if (!query) throw new Error("no database");
      if (rows.length) {
        const values = rows.map((_, i) => `($1, $${i * 3 + 2}, $${i * 3 + 3}, $${i * 3 + 4}::bigint)`).join(", ");
        await query(
          `INSERT INTO app_use (app, period, key, uses) VALUES ${values} ON CONFLICT (app, period, key) DO UPDATE SET uses = app_use.uses + excluded.uses`,
          [app, ...rows.flatMap(([row, uses]) => [...row.split("|").slice(1), uses])],
        );
        rows.length = 0;
        await query("DELETE FROM app_use WHERE period = 'now' AND key::bigint < $1", [Number(slot) - 200]);
      }
      const found = await query("SELECT key, uses FROM app_use WHERE app = $1 AND period = 'now' AND key::bigint >= $2", [app, Number(slot) - 1]);
      state.freshAt = Date.now();
      state.listening = found.map((r) => ({ slot: Number(r.key), uses: Number(r.uses) }));
    } catch (error) {
      // Kept for the next try.
      rows.forEach(([row, uses]) => waiting.set(row, (waiting.get(row) ?? 0) + uses));
      Object.assign(state, before);
      throw error;
    }
  }
  const at = (key: number) => (state.listening.find((l) => l.slot === key)?.uses ?? 0) + (waiting.get(`${app}|now|${key}`) ?? 0);
  return { now: Math.max(at(Number(slot)), at(Number(slot) - 1)), age: Math.round((Date.now() - state.freshAt) / 1000) };
}

export async function loadUse(app: string): Promise<Use> {
  const query = await db();
  const slot = Number(periodKey("now"));
  const rows = await query("SELECT period, key, uses FROM app_use WHERE app = $1", [app]);
  const uses = (period: Period, key: string) => Number(rows.find((r) => r.period === period && r.key === key)?.uses ?? 0);
  return {
    // The running half hour has only just begun at times, so the fuller of the last two is shown.
    now: Math.max(uses("now", String(slot)), uses("now", String(slot - 1))),
    day: uses("day", periodKey("day")),
    week: uses("week", periodKey("week")),
    month: uses("month", periodKey("month")),
  };
}
