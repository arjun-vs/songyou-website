import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Lumo Labs: small, free Android apps from Kerala";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The picture shown when a Lumo Labs link is shared. Built once, at build time. */
export default async function Image() {
  const logo = `data:image/svg+xml;base64,${(await readFile(join(process.cwd(), "public/lumo.svg"))).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#0B0A0F", padding: 80, position: "relative" }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 660 }}>
          <div style={{ fontSize: 84, fontWeight: 800, color: "#F5F3F7", lineHeight: 1.02, letterSpacing: -2 }}>One app for your music, one for your focus</div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#A19DA8" }}>Lumo Labs · SongYou and Mimi Focus, free for Android</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={320} height={320} alt="" />
      </div>
    ),
    size,
  );
}
