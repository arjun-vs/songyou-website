import Image from "next/image";
import { site } from "@/lib/config";

/** The Lumo Labs mark, an L whose foot ends in a light, with the name. */
export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image src="/lumo.svg" alt="" width={32} height={32} className="h-8 w-8" priority />
      <span className="font-display text-xl font-semibold leading-none">{site.name}</span>
    </span>
  );
}
