import { NextRequest, NextResponse } from "next/server";
import { findApp } from "@/lib/apps";
import { assetUrl, splitFor } from "@/lib/releases";

/**
 * GET /api/update[?app=id][&version=x.y.z][&abi=arm64-v8a]: what our apps read to offer an update. No app means SongYou.
 * The app downloads through /api/download, checks the size and SHA-256 given here, and installs
 * only an APK signed with the same key as the app already on the phone.
 */
export function GET(request: NextRequest) {
  const asked = request.nextUrl.searchParams.get("version");
  const app = findApp(request.nextUrl.searchParams.get("app"));
  const release = asked ? app?.releases.find((r) => r.version === asked) : app?.releases[0];
  if (!app || !release) return NextResponse.json({ error: "not found" }, { status: 404 });
  const split = splitFor(release, request.nextUrl.searchParams.get("abi"));
  const file = split?.file ?? release;
  const available = assetUrl(release) !== null;
  // The apps accept only links on the address they asked, and the site has more than one address.
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0].trim() ?? "https";
  const origin = `${proto}://${request.headers.get("host") ?? request.nextUrl.host}`;
  return NextResponse.json(
    {
      version: release.version,
      notes: release.notes.map((line) => `- ${line}`).join("\n"),
      page: `${origin}${app.page}`,
      ...(release.special && { special: release.special }),
      apk: available
        ? {
            name: file.apkFile,
            url: `${origin}/api/download?${app.id === "songyou" ? "" : `app=${app.id}&`}version=${encodeURIComponent(release.version)}${split ? `&abi=${split.abi}` : ""}`,
            size: file.sizeBytes,
            sha256: file.sha256,
          }
        : null,
    },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
}
