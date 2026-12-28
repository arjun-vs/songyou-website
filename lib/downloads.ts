import "server-only";
import { releasesRepo } from "./releases";

/**
 * Finished downloads come from GitHub, which counts every time the APK file is actually served.
 * The site redirects to that file, so this is the only honest count of completed downloads.
 */
export async function githubDownloadCounts(): Promise<{ byVersion: Record<string, number>; ok: boolean }> {
  try {
    const response = await fetch(`https://api.github.com/repos/${releasesRepo}/releases?per_page=100`, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      next: { revalidate: 600 },
    });
    if (!response.ok) return { byVersion: {}, ok: false };
    const list = (await response.json()) as { tag_name: string; assets: { name: string; download_count: number }[] }[];
    const byVersion: Record<string, number> = {};
    for (const release of list) {
      const version = release.tag_name.replace(/^v/, "");
      byVersion[version] = release.assets.filter((a) => a.name.endsWith(".apk")).reduce((sum, a) => sum + a.download_count, 0);
    }
    return { byVersion, ok: true };
  } catch {
    return { byVersion: {}, ok: false };
  }
}
