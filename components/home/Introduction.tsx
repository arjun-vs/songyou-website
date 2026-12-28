import { Reveal } from "@/components/shared/Reveal";

export default function Introduction() {
  return (
    <section id="discover" className="scroll-mt-24 px-5 py-28 sm:px-8 sm:py-40">
      <Reveal className="mx-auto max-w-4xl text-center">
        <h2 className="text-balance text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
          More than just <span className="text-lime">music.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">
          Designed to make everyday listening feel effortless. SongYou brings together a thoughtful interface and a music experience that feels natural.
        </p>
      </Reveal>
    </section>
  );
}
