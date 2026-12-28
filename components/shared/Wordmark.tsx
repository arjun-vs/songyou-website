import Image from "next/image";

/** The SongYou emblem and the script wordmark: "Song" in white, "You" in lime. */
export function Wordmark({ size = "text-2xl", emblem = true }: { size?: string; emblem?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="SongYou">
      {emblem && <Image src="/logo.svg" alt="" width={34} height={34} className="h-8 w-8" priority />}
      <span aria-hidden className={`font-script leading-none ${size}`}>
        Song<span className="text-lime">You</span>
      </span>
    </span>
  );
}
