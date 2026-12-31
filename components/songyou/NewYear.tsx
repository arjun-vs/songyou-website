import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/shared/Button";
import NewYearCountdown from "@/components/songyou/NewYearCountdown";

/** The app's surprise comes back every year, and so does this section: from 26 December to 7 January. */
export function newYearSeason(now = new Date()): number | null {
  const month = now.getUTCMonth();
  const day = now.getUTCDate();
  if (month === 11 && day >= 26) return now.getUTCFullYear() + 1;
  if (month === 0 && day <= 7) return now.getUTCFullYear();
  return null;
}

const lengths = [1, 0.55, 0.8, 0.42, 0.95, 0.62, 0.75, 0.5];

/** The app's fireworks: the emblem's uneven sound bars, thrown outwards. */
function Burst({ className, colour, delay }: { className: string; colour: string; delay: string }) {
  return (
    <svg aria-hidden viewBox="-100 -100 200 200" className={`burst absolute ${className}`} style={{ animationDelay: delay }}>
      {Array.from({ length: 24 }, (_, i) => {
        const far = 66 + 30 * lengths[(i * 3) % 8];
        return <line key={i} x1={0} x2={0} y1={-(far - 26 * lengths[i % 8])} y2={-far} transform={`rotate(${i * 15})`} stroke={colour} strokeWidth={3.4} strokeLinecap="round" />;
      })}
    </svg>
  );
}

/** Says that a surprise is there, never what it is. */
export default function NewYear({ year }: { year: number }) {
  return (
    <section id="new-year" aria-labelledby="new-year-title" className="relative isolate scroll-mt-20 overflow-hidden px-5 py-28 sm:px-8 sm:py-40">
      <Burst className="left-[-8%] top-4 -z-10 w-44 sm:left-[6%] sm:w-72" colour="#D7F45B" delay="0s" />
      <Burst className="right-[-10%] top-20 -z-10 w-40 sm:right-[8%] sm:top-10 sm:w-60" colour="#F1FF83" delay="1.3s" />
      <Burst className="bottom-2 left-[24%] -z-10 w-36 sm:w-48" colour="#A8D94B" delay="2.6s" />
      <Reveal className="mx-auto max-w-3xl text-center">
        <NewYearCountdown year={year} />
        <h2 id="new-year-title" className="mt-7 text-balance text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
          SongYou has a surprise for you.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">
          We won&apos;t say what it is. Update to version 1.0.0, then open the app when {year} begins.
        </p>
        <div className="mt-9 flex justify-center"><Button href="#download">Get SongYou for the New Year</Button></div>
      </Reveal>
    </section>
  );
}
