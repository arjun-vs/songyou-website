/**
 * SongYou releases, newest first. To ship a new version:
 * 1. Attach the APK to a GitHub release of this repository, tagged `songyou-v<version>`.
 * 2. Add an entry at the top of this list and deploy.
 * The first entry is the one the Download button serves.
 */
export type Release = {
  version: string;
  /** File name of the APK attached to the GitHub release; also the name users save it as. */
  apkFile: string;
  sizeBytes: number;
  /** ISO date, YYYY-MM-DD. */
  releasedOn: string;
  minAndroid: string;
  notes: string[];
  /** SHA-256 of the APK file, lowercase hex. The app checks it before installing an update. */
  sha256: string;
  /**
   * Where the APK is stored: the tag of a GitHub release of this repository, which downloads at once,
   * or (older releases) a Google Drive file shared as "Anyone with the link", where some people
   * get Drive's virus scan page first.
   */
  storage: { googleDrive: string } | { githubTag: string };
};

export const releases: Release[] = [
  {
    version: "0.1.7",
    apkFile: "SongYou-v0.1.7.apk",
    sizeBytes: 103_988_774,
    sha256: "caa0ac38f74c8db833ea4328ffd82e6945593f0ce3254deb58637fcfd8915204",
    releasedOn: "2026-12-30",
    minAndroid: "Android 8.0 or newer",
    storage: { googleDrive: "1-wIro-rkDGIbHoRIbMXKZcThFk4AlDf2" },
    notes: [
      "Android Auto: Recently played and Downloaded open as lists.",
      "Android Auto: a choice that brings no songs keeps your music playing and shows a short message.",
      "Android Auto: covers are no longer cut off.",
      "Settings, Car: how to make SongYou appear in Android Auto.",
      "Also new since 0.1.5: a visualizer that follows the real sound, a volume bar and download key on Now Playing, and MP3s in the Music folder.",
    ],
  },
  {
    version: "0.1.5",
    apkFile: "SongYou-v0.1.5.apk",
    sizeBytes: 102_995_749,
    sha256: "6c7655c4fd8a226c654b5422b4037f216b7cbe2f78a338c2463c3057facc5a70",
    releasedOn: "2026-12-29",
    minAndroid: "Android 8.0 or newer",
    storage: { githubTag: "songyou-v0.1.5" },
    notes: [
      "Spotify playlists, playlist links and Liked songs keep loading when Spotify refuses song details.",
      "Shared Spotify song links show their artists again.",
    ],
  },
];

export const releasesRepo = "arjun-vs/songyou-website";

export function latestRelease(): Release | undefined {
  return releases[0];
}

export function findRelease(version: string) {
  return releases.find((r) => r.version === version);
}

/** Where the APK file actually lives. Only the download route sends people here. */
export function assetUrl(release: Release): string | null {
  if ("googleDrive" in release.storage) {
    const id = driveFileId(release.storage.googleDrive);
    if (!id) return null;
    // confirm=t skips Drive's "can't scan large files for viruses" page, so the download starts at once.
    return `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`;
  }
  return `https://github.com/${releasesRepo}/releases/download/${release.storage.githubTag}/${release.apkFile}`;
}

/** The file id from a Drive share link (".../file/d/<id>/view", "...?id=<id>") or a bare id. */
export function driveFileId(linkOrId: string): string | null {
  const text = linkOrId.trim();
  const id = text.match(/\/d\/([A-Za-z0-9_-]+)/)?.[1] ?? text.match(/[?&]id=([A-Za-z0-9_-]+)/)?.[1] ?? text;
  return /^[A-Za-z0-9_-]{20,}$/.test(id) ? id : null;
}

export function formatSize(bytes: number) {
  return `${(bytes / 1_000_000).toFixed(0)} MB`;
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
