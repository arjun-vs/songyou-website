import "server-only";

/**
 * Small tables: events, app totals, and the people who test an app. On the server it is Neon Postgres (DATABASE_URL);
 * on a developer's PC without DATABASE_URL it is a local PGlite file in .data/.
 */
type Row = Record<string, unknown>;
type Query = (text: string, params?: unknown[]) => Promise<Row[]>;

const SCHEMA = `
CREATE TABLE IF NOT EXISTS events (
  id BIGSERIAL PRIMARY KEY,
  type TEXT NOT NULL,
  path TEXT,
  visitor TEXT,
  referrer TEXT,
  country TEXT,
  version TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS events_type_time ON events (type, created_at);
CREATE INDEX IF NOT EXISTS events_visitor_time ON events (visitor, created_at);
-- A visitor id changes every day, so one unique_visitor row per id is one per person per day.
CREATE UNIQUE INDEX IF NOT EXISTS events_one_visit ON events (visitor) WHERE type = 'unique_visitor';
CREATE TABLE IF NOT EXISTS app_use (
  app TEXT NOT NULL,
  period TEXT NOT NULL,
  key TEXT NOT NULL,
  uses BIGINT NOT NULL,
  PRIMARY KEY (app, period, key)
);
CREATE TABLE IF NOT EXISTS testers (
  id BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new',
  joined_on DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
`;

// Shared by all pages: in development each page loads this file anew, and two PGlites would break the local file.
const shared = globalThis as typeof globalThis & { databaseReady?: Promise<Query> | null };

async function connect(): Promise<Query> {
  const url = process.env.DATABASE_URL;
  if (url) {
    const { neon } = await import("@neondatabase/serverless");
    const sql = neon(url);
    const query: Query = async (text, params = []) => (await sql.query(text, params)) as Row[];
    for (const statement of SCHEMA.split(";").map((s) => s.trim()).filter(Boolean)) await query(statement);
    return query;
  }
  if (process.env.NODE_ENV === "production" && process.env.VERCEL) {
    throw new Error("DATABASE_URL is not set");
  }
  const { PGlite } = await import("@electric-sql/pglite");
  const { mkdir } = await import("node:fs/promises");
  await mkdir("./.data", { recursive: true });
  const db = new PGlite("./.data/pglite");
  await db.exec(SCHEMA);
  return async (text, params = []) => (await db.query<Row>(text, params)).rows;
}

export function db(): Promise<Query> {
  return (shared.databaseReady ??= connect().catch((error) => { shared.databaseReady = null; throw error; }));
}
