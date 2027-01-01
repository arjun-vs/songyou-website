import { NextRequest, NextResponse } from "next/server";
import { findApp } from "@/lib/apps";
import { assetUrl, splitFor } from "@/lib/releases";
import { clientIp, country, isBot, rateLimited, record, referrerHost, visitorId } from "@/lib/analytics";

/** GET /api/download[?app=id][&version=x.y.z][&abi=arm64-v8a]: counts the start, then sends the browser to the APK file. */
export async function GET(request: NextRequest) {
  const asked = request.nextUrl.searchParams.get("version");
  const app = findApp(request.nextUrl.searchParams.get("app"));
  const release = asked ? app?.releases.find((r) => r.version === asked) : app?.releases[0];
  const split = release ? splitFor(release, request.nextUrl.searchParams.get("abi")) : null;
  const target = release ? assetUrl(release, split?.file.apkFile) : null;
  if (!app || !release || !target) {
    return NextResponse.redirect(new URL(app?.page ?? "/apps", request.url), 302);
  }
  const userAgent = request.headers.get("user-agent");
  const ip = clientIp(request.headers);
  if (!isBot(userAgent) && !rateLimited(`dl:${ip}`, 10)) {
    try {
      await record({
        type: "download_started",
        path: app.page,
        visitor: visitorId(ip, userAgent ?? ""),
        referrer: referrerHost(request.headers.get("referer"), request.headers.get("host")),
        country: country(request.headers),
        // SongYou's versions stay as they were; the others carry the app's name.
        version: app.id === "songyou" ? release.version : `${app.id} ${release.version}`,
      });
    } catch (error) {
      // A counting problem must never stop the download.
      console.error("download count failed", error);
    }
  }
  const response = NextResponse.redirect(target, 302);
  response.headers.set("Cache-Control", "no-store");
  return response;
}
