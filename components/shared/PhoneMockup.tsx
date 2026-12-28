import Image from "next/image";

/** A phone frame around a real SongYou screenshot. Swap the image to change what it shows. */
export function PhoneMockup({ src, alt, priority = false, className = "" }: { src: string; alt: string; priority?: boolean; className?: string }) {
  return (
    <div className={`relative rounded-[2.6rem] border border-white/10 bg-[#050507] p-2.5 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] ${className}`}>
      <div className="relative aspect-[1080/2400] overflow-hidden rounded-[2.1rem] bg-surface">
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 70vw, 320px" className="object-cover object-top" priority={priority} />
      </div>
      <span aria-hidden className="absolute left-1/2 top-4 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/80" />
    </div>
  );
}

/** A car screen frame for Android Auto screenshots. */
export function CarMockup({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative rounded-[1.6rem] border border-white/10 bg-[#050507] p-2.5 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
      <div className="relative aspect-[770/700] overflow-hidden rounded-[1.1rem] bg-surface">
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 90vw, 560px" className="object-cover" />
      </div>
    </div>
  );
}
