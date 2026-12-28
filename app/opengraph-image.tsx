import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "SongYou: Your Music In Your Pocket.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The picture shown when a SongYou link is shared. Built once, at build time. */
export default async function Image() {
  const logo = `data:image/svg+xml;base64,${(await readFile(join(process.cwd(), "public/logo.svg"))).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#0B0A0F", padding: 80, position: "relative" }}>
        <div style={{ position: "absolute", right: -120, top: -60, width: 760, height: 760, borderRadius: 9999, background: "radial-gradient(closest-side, rgba(215,244,91,0.45), rgba(215,244,91,0) 75%)" }} />
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={120} height={120} alt="" />
          <div style={{ marginTop: 40, fontSize: 84, fontWeight: 800, color: "#F5F3F7", lineHeight: 1.02, letterSpacing: -2 }}>Music feels better with SongYou.</div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#A19DA8" }}>Free for Android · Your Music In Your Pocket.</div>
        </div>
      </div>
    ),
    size,
  );
}
