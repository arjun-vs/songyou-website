import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, children, center = false }: { eyebrow?: string; title: string; children?: ReactNode; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      {eyebrow && <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-lime">{eyebrow}</p>}
      <h2 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">{title}</h2>
      {children && <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">{children}</p>}
    </div>
  );
}
