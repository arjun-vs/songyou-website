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
    version: "0.1.8",
    apkFile: "SongYou-v0.1.8.apk",
    sizeBytes: 104_127_686,
    sha256: "5c48a46a4f560ecfd6b86e5e3db3f127028187a4ed319ac2ce923ad9c9c29ab1",
    releasedOn: "2026-12-30",
    minAndroid: "Android 8.0 or newer",
    storage: { githubTag: "songyou-v0.1.8" },
    notes: [
      "Songs play again after a change at YouTube left many of them loading. Please update.",
      "Offline mix: your most played songs stay on your phone, downloaded on Wi-Fi only.",
      "Playlists made from your listening, and a monthly recap you can share.",
      "A new equalizer page, and the mini player now shows in landscape.",
      "Backups now include your loved songs, name and song languages. Export a new backup: older ones do not have them.",
      "If the visualizer stops moving, the app tells you why.",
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
