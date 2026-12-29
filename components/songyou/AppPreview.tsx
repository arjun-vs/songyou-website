import { Reveal } from "@/components/shared/Reveal";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { SectionHeading } from "@/components/shared/SectionHeading";

/** Three phones fanned out: Look, Home and Explore. */
export default function AppPreview() {
  return (
    <section className="relative isolate overflow-hidden px-5 py-32 sm:px-8 sm:py-44">
      <div aria-hidden className="glow absolute left-1/2 top-2/3 -z-10 h-[560px] w-[900px] -translate-x-1/2 -translate-y-1/2" />
      <Reveal>
        <SectionHeading eyebrow="Make it yours" title="Dark or light, calm or lively." center>
          Pick light or dark, turn animations and moving backgrounds off, and pick what Home shows. SongYou stays light on older phones too.
        </SectionHeading>
      </Reveal>
      <Reveal delay={0.1} className="mx-auto mt-16 flex max-w-4xl items-end justify-center">
        <div className="relative z-0 hidden w-[230px] translate-x-10 translate-y-8 -rotate-6 opacity-90 sm:block">
          <PhoneMockup src="/screenshots/look.webp" alt="SongYou Look settings: light or dark, motion and lists" />
        </div>
        <div className="relative z-10 w-[64vw] max-w-[280px]">
          <PhoneMockup src="/screenshots/player.webp" alt="SongYou player" />
        </div>
        <div className="relative z-0 hidden w-[230px] -translate-x-10 translate-y-8 rotate-6 opacity-90 sm:block">
          <PhoneMockup src="/screenshots/explore.webp" alt="SongYou moods" />
        </div>
      </Reveal>
    </section>
  );
}
