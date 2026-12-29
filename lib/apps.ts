import { releases as songyouReleases, type Release } from "./releases";

/** The apps on the "Our apps" page. SongYou keeps its own Home and Download pages; the others live here. */
export type AppInfo = {
  /** The `app` value in /api/update and /api/download. Never change it: installed apps ask with it. */
  id: string;
  name: string;
  icon: string;
  tagline: string;
  description: string;
  points: string[];
  /** Newest first. */
  releases: Release[];
  /** The page an app opens when it can't update itself. */
  page: string;
};

const mimiReleases: Release[] = [
  {
    version: "0.11.0",
    apkFile: "MimiFocus-v0.11.0.apk",
    sizeBytes: 9_760_282,
    sha256: "253f49975a8398ae225d9460e174421c5bab4c081eb4a49a53468d7d292e558f",
    releasedOn: "2026-12-29",
    minAndroid: "Android 8.0 or newer",
    // The newest release's Drive share link is the MIMI_APK_DRIVE_LINK setting in Vercel.
    storage: { googleDrive: process.env.MIMI_APK_DRIVE_LINK ?? "" },
    notes: [
      "YouTube study channels: choose the channels you learn from, and only their videos open while you focus.",
      "Updates arrive inside the app: Mimi tells you when a new version is ready.",
      "No session starts by itself after the tutorial.",
    ],
  },
];

export const apps: AppInfo[] = [
  {
    id: "songyou",
    name: "SongYou",
    icon: "/logo.svg",
    tagline: "Your Music In Your Pocket.",
    description: "A clean, personal way to play the music you love, with synced lyrics, moods and Android Auto.",
    points: ["Mixes and moods in your languages", "Synced lyrics and a player that follows the cover", "Android Auto"],
    releases: songyouReleases,
    page: "/download",
  },
  {
    id: "mimi-focus",
    name: "Mimi Focus",
    icon: "/apps/mimi-focus.svg",
    tagline: "Study with a firefly by your side.",
    description:
      "A study timer with Mimi, a small firefly who keeps distracting apps closed while you focus. In Malayalam and English.",
    points: [
      "Blocks Reels, Shorts and any app you choose",
      "Opens YouTube only for your study channels",
      "Goals, topics, streaks and a weekly review",
      "No account, no ads",
    ],
    releases: mimiReleases,
    page: "/apps#mimi-focus",
  },
];

/** SongYou versions already installed ask without an app name, so no name means SongYou. */
export function findApp(id: string | null): AppInfo | undefined {
  return apps.find((app) => app.id === (id ?? "songyou"));
}
