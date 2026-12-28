import { Reveal } from "@/components/shared/Reveal";
import { CoffeeButton } from "@/components/shared/CoffeeButton";

export default function SupportSection() {
  return (
    <section className="px-5 pb-28 pt-8 sm:px-8 sm:pb-36">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Enjoying SongYou?</h2>
        <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">
          SongYou is built with passion and lots of coffee. If you enjoy using it, consider supporting its development. Every contribution helps us improve.
        </p>
        <div className="mt-8"><CoffeeButton /></div>
      </Reveal>
    </section>
  );
}
