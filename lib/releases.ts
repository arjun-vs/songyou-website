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
   * Smaller files for one processor type each, in the same GitHub release. SongYou 1.0.1 and newer asks for
   * its own with `abi`; older versions and the Download button get `apkFile`, which runs on every phone.
   */
  perAbi?: Partial<Record<Abi, ApkFile>>;
  /**
   * Only for a special release: the words of the notification that the app (1.0.0 or newer) shows
   * once, by language code. English is needed; it stands in for a language that is missing.
   */
  special?: { en: SpecialNews } & Partial<Record<"de" | "es" | "fr" | "it" | "pt", SpecialNews>>;
  /**
   * Where the APK is stored: the tag of a GitHub release of this repository, which downloads at once,
   * or (older releases) a Google Drive file shared as "Anyone with the link", where some people
   * get Drive's virus scan page first.
   */
  storage: { googleDrive: string } | { githubTag: string };
};

export type Abi = "arm64-v8a" | "armeabi-v7a";
export type ApkFile = { apkFile: string; sizeBytes: number; sha256: string };

type SpecialNews = { title: string; text: string };

export const releases: Release[] = [
  {
    version: "1.0.1",
    apkFile: "SongYou-v1.0.1.apk",
    sizeBytes: 46_869_271,
    sha256: "dd335665af8e8b2e4fd92f5f8960e576bb46a27ef79cb657dde5863444e3636a",
    perAbi: {
      "arm64-v8a": { apkFile: "SongYou-v1.0.1-arm64-v8a.apk", sizeBytes: 35_946_780, sha256: "5ba0fd452b401134be13d2bd950264143b65241d8e43d03f856233e00f5c5693" },
      "armeabi-v7a": { apkFile: "SongYou-v1.0.1-armeabi-v7a.apk", sizeBytes: 30_320_632, sha256: "c45516f17244964faecbcdaded28d1cbb7d864d3527a1b34b7ace390d0275a95" },
    },
    releasedOn: "2027-01-01",
    minAndroid: "Android 8.0 or newer",
    storage: { githubTag: "songyou-v1.0.1" },
    notes: [
      "Much smaller: the download is less than half the size, and SongYou takes far less room on your phone.",
      "Songs you heard lately now keep to a limit, and the oldest make way by themselves. Want to hear a song without internet? Download it. Your downloads are never removed.",
      "Pick the language you want to hear on Home: one, some or all of yours.",
      "Moods and My Mix fit better.",
      "New Simple look: plain pages and fewer buttons. You find it in You, Look.",
      "Join our Telegram group from the app to ask for features and hear about updates.",
      "A short tour shows what is new after the update.",
    ],
  },
  {
    version: "1.0.0",
    apkFile: "SongYou-v1.0.0.apk",
    sizeBytes: 104_336_670,
    sha256: "efe5531f117b2507b032a574a0e121c9de76513c4d0ffc7807eca8307331dd52",
    releasedOn: "2026-12-31",
    minAndroid: "Android 8.0 or newer",
    storage: { githubTag: "songyou-v1.0.0" },
    notes: [
      "A New Year surprise update. Open SongYou when 2027 begins!",
      "Better suggestions, with fewer songs that repeat.",
      "The player can be swiped out of the notifications again after you pause.",
      "SongYou can tell you when a special update is out. Turn it off in Settings, Special updates.",
      "Backups now include everything new in this version. Export a new one after the New Year.",
    ],
    special: {
      en: { title: "A New Year surprise from SongYou!", text: "Something is waiting for you. Update now!" },
      de: { title: "Eine Neujahrsüberraschung von SongYou!", text: "Etwas wartet auf dich. Jetzt aktualisieren!" },
      es: { title: "¡Una sorpresa de Año Nuevo de SongYou!", text: "Algo te espera. ¡Actualiza ahora!" },
      fr: { title: "Une surprise de Nouvel An de SongYou !", text: "Quelque chose vous attend. Mettez à jour maintenant !" },
      it: { title: "Una sorpresa di Capodanno da SongYou!", text: "Qualcosa ti aspetta. Aggiorna ora!" },
      pt: { title: "Uma surpresa de Ano Novo do SongYou!", text: "Algo espera por você. Atualize agora!" },
    },
  },
];

export const releasesRepo = "arjun-vs/songyou-website";

export function latestRelease(): Release | undefined {
  return releases[0];
}

export function findRelease(version: string) {
  return releases.find((r) => r.version === version);
}

/** The smaller file for `abi` when the release has one. */
export function splitFor(release: Release, abi: string | null): { abi: Abi; file: ApkFile } | null {
  if (abi !== "arm64-v8a" && abi !== "armeabi-v7a") return null;
  const file = "githubTag" in release.storage ? release.perAbi?.[abi] : undefined;
  return file ? { abi, file } : null;
}

/** Where the APK file actually lives. Only the download route sends people here. */
export function assetUrl(release: Release, apkFile = release.apkFile): string | null {
  if ("googleDrive" in release.storage) {
    const id = driveFileId(release.storage.googleDrive);
    if (!id) return null;
    // confirm=t skips Drive's "can't scan large files for viruses" page, so the download starts at once.
    return `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`;
  }
  return `https://github.com/${releasesRepo}/releases/download/${release.storage.githubTag}/${apkFile}`;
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
