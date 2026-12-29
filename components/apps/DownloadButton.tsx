"use client";
import { Download } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/shared/Button";

/** The APK button. Only after a visitor has taken the app does one quiet line mention support. */
export function DownloadButton({ appId }: { appId: string }) {
  const [started, setStarted] = useState(false);
  return (
    <>
      <span onClick={() => setStarted(true)}>
        <Button href={`/api/download?app=${appId}`}><Download className="h-4.5 w-4.5" aria-hidden /> Download APK</Button>
      </span>
      <p role="status" className={started ? "order-last w-full text-[15px] leading-relaxed text-muted" : "sr-only"}>
        {started && <>Your download is starting. Enjoy it! If you like the app later, you can <Link href="/#treat" className="font-semibold text-text underline underline-offset-4 hover:text-lime">treat us to a chaya</Link>.</>}
      </p>
    </>
  );
}
