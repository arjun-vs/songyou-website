import { NextRequest, NextResponse } from "next/server";
import { assetUrl, findRelease, latestRelease } from "@/lib/releases";
import { site } from "@/lib/config";

/**
 * GET /api/update[?version=x.y.z]: what the SongYou app reads to offer an update.
 * The app downloads through /api/download, checks the size and SHA-256 given here, and installs
 * only an APK signed with the same key as the app already on the phone.
 */
export function GET(request: NextRequest) {
  const asked = request.nextUrl.searchParams.get("version");
  const release = asked ? findRelease(asked) : latestRelease();
  if (!release) return NextResponse.json({ error: "not found" }, { status: 404 });
  const available = assetUrl(release) !== null;
  return NextResponse.json(
    {
      version: release.version,
      notes: release.notes.map((line) => `- ${line}`).join("\n"),
      page: `${site.url}/download`,
      apk: available
        ? {
            name: release.apkFile,
            url: `${site.url}/api/download?version=${encodeURIComponent(release.version)}`,
            size: release.sizeBytes,
            sha256: release.sha256,
          }
        : null,
    },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
}
