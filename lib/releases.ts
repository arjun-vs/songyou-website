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
    version: "0.1.6",
    apkFile: "SongYou-v0.1.6.apk",
    sizeBytes: 103_983_946,
    sha256: "ea4dde9e674855ddaaba402ca7f39bc8e68ca7a00060dbe395abc2c63768042e",
    releasedOn: "2026-12-29",
    minAndroid: "Android 8.0 or newer",
    storage: { googleDrive: "1AARKb68629e3IiybFPx7J3yb2446qbVw" },
    notes: [
      "New visualizer that follows the real sound, in five styles, on Now Playing, full screen or your lock screen. Off until you turn it on.",
      "Volume bar on Now Playing and SongYou's lock screen player.",
      "Download key on Now Playing, playlists and albums, and \"Download again\" for a fresh copy.",
      "Songs saved to the Music folder are now MP3s with title, artist and cover, in the size you pick.",
      "Home shows how many people are listening now. It is only a number, with nothing about you; switch it off with \"Count me in\" in You.",
      "Now Playing has a landscape layout, and song changes no longer flash.",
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
  {
    version: "0.1.4",
    apkFile: "SongYou-v0.1.4.apk",
    sizeBytes: 102_995_745,
    sha256: "91182f51856ca824359b14aa1531a7783542fae00227a9de009d85f88a25b9b5",
    releasedOn: "2026-12-29",
    minAndroid: "Android 8.0 or newer",
    storage: { googleDrive: "1ckaOoCfMP45yuqeX_TiHQ3GVxeiFBB5h" },
    notes: [
      "Search works again: YouTube Music had started refusing it.",
      "Moods start reliably and show a spinner while the mix loads; the last mood you tap is the one that plays.",
      "Better mood mixes: songs in your languages, a mix of artists, no hour-long jukeboxes.",
      "New \"Disclaimer and legal\" in About SongYou.",
    ],
  },
  {
    version: "0.1.3",
    apkFile: "SongYou-v0.1.3.apk",
    sizeBytes: 102_971_125,
    sha256: "8c355c500440b72217ea5e5f6e1cf5bd73f0f898cf82581a12e172c1eff50055",
    releasedOn: "2026-12-29",
    minAndroid: "Android 8.0 or newer",
    storage: { googleDrive: "1ybwqEX9K28Ln4SnAHBbIsOblpr8S_sCl" },
    notes: [
      "Moods now play songs in the languages you chose, not just English.",
      "Songs by the artists you love still come first in a mood.",
    ],
  },
  {
    version: "0.1.2",
    apkFile: "SongYou-v0.1.2.apk",
    sizeBytes: 102_971_125,
    sha256: "a717e47827bb8d4fc9923672e599af23c6bbfbeeaa9e9baa49abbfd4f0c019b3",
    releasedOn: "2026-12-29",
    minAndroid: "Android 8.0 or newer",
    storage: { googleDrive: "1GCFId4Bte5Cmh0FCJOvst_44mG2XfuH3" },
    notes: [
      "The mini player no longer covers the last row on Home and You (Your artists, settings).",
    ],
  },
  {
    version: "0.1.1",
    apkFile: "SongYou-v0.1.1.apk",
    sizeBytes: 102_971_125,
    sha256: "222fb9422346c367708aa5e7e534d515afa17ff5b4f81a52de842dbf49a33fb1",
    releasedOn: "2026-12-28",
    minAndroid: "Android 8.0 or newer",
    storage: { googleDrive: "1Ww2a3s2G5pOtqHAiQB1JZ5W-KGoSCJru" },
    notes: [
      "Now Playing settings show only the options the player really uses.",
      "New \"Colours from the song\" switch: turn it off and the player, lyrics and queue stay SongYou lime.",
      "The More button and Hide status bar switches now work in the player.",
      "Update checks come from the SongYou website.",
    ],
  },
  {
    version: "0.1.0",
    apkFile: "SongYou-v0.1.0.apk",
    sizeBytes: 102_971_097,
    sha256: "ab0096f333a68124617baafc13193efcb363bf3ed77bf91800b8db09f5200e24",
    releasedOn: "2026-12-28",
    minAndroid: "Android 8.0 or newer",
    storage: { googleDrive: "19C9kxewiH6tLRbspS1MrhuCSHsNqDCGn" },
    notes: [
      "First release of SongYou.",
      "Home built around you: your mix, moods, and songs picked from what you played last.",
      "Pick the languages you listen in and the songs you love; recommendations follow them.",
      "Synced lyrics, a full-screen player that takes its colours from the cover, and a queue you can reorder.",
      "Android Auto with Home, Moods, Library, Queue and lyrics for passengers.",
      "Light and dark looks, and switches to turn animations and moving backgrounds off.",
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
