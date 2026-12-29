import { features } from "@/lib/features";
import { Reveal } from "@/components/shared/Reveal";
import { CarMockup, PhoneMockup } from "@/components/shared/PhoneMockup";

/** One feature per screen height, text and screenshot swapping sides as the visitor scrolls. */
export default function FeatureShowcase() {
  return (
    <section aria-label="Features" className="px-5 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-28 sm:gap-40">
        {features.map((feature, index) => {
          const flip = index % 2 === 1;
          return (
            <article key={feature.title} className={`grid items-center gap-12 md:grid-cols-2 md:gap-20 ${flip ? "md:[&>*:first-child]:order-2" : ""}`}>
              <Reveal className="max-w-md md:justify-self-center">
                <p className="mb-4 text-sm font-bold tabular-nums text-lime">0{index + 1}</p>
                <h3 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">{feature.title}</h3>
                <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">{feature.text}</p>
              </Reveal>
              <Reveal delay={0.1} className="relative justify-self-center">
                <div aria-hidden className="glow absolute inset-0 -z-10 scale-90 opacity-60" />
                {feature.wide
                  ? <div className="w-[88vw] max-w-[520px]"><CarMockup src={feature.image} alt={feature.alt} /></div>
                  : <div className="w-[62vw] max-w-[280px]"><PhoneMockup src={feature.image} alt={feature.alt} /></div>}
              </Reveal>
            </article>
          );
        })}
      </div>
    </section>
  );
}
