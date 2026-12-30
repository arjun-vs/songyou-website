import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/shared/Button";
import { mimiTest, site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Test Mimi Focus",
  description: "Help Mimi Focus get onto Google Play: join the test with your Google account and keep the app for 14 days.",
  alternates: { canonical: "/mimi-focus/testers" },
};

const ERRORS: Record<string, string> = {
  email: "That email address doesn't look right. Please check it.",
  consent: "Please tick the box, so that we may save your email address.",
  wait: "Too many tries. Please wait 15 minutes.",
  server: "That didn't work on our side. Please try again in a moment.",
};

const steps = [
  "Leave the email address of the Google account you use in the Play Store",
  "We put it on the list and write to you with the link to join",
  "Join, install Mimi Focus from Google Play and keep it for at least 14 days",
  "Use it when you study, and tell us what is broken or missing",
];

export default async function TestersPage({ searchParams }: { searchParams: Promise<{ done?: string; error?: string }> }) {
  const { done, error } = await searchParams;
  return (
    <div className="px-5 pb-32 pt-32 sm:px-8 sm:pt-44">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2 lg:gap-24">
        <section>
          <Image src="/apps/mimi-happy.svg" alt="" width={120} height={120} className="h-28 w-28" />
          <h1 className="mt-6 text-balance font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">Help Mimi get onto Google Play</h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted">
            Google asks for at least 12 people who test a new app for 14 days in a row before everybody can get it. You need an Android phone with Android 8 or newer. It costs nothing, and you can leave at any time.
          </p>
          <ol className="mt-8 space-y-3 text-muted">
            {steps.map((step, i) => (
              <li key={step} className="flex gap-4 leading-relaxed"><span className="w-4 shrink-0 tabular-nums text-text">{i + 1}</span>{step}</li>
            ))}
          </ol>
        </section>

        <section id="form" className="scroll-mt-28 space-y-6 self-start">
          {error && <p role="alert" className="rounded-2xl border border-line bg-surface p-5 text-red-300">{ERRORS[error] ?? ERRORS.server}</p>}
          {done === "signup" && <p role="status" className="rounded-2xl border border-line bg-surface p-5"><strong>Thank you!</strong> You are on our list. We write to you when you can join.</p>}
          {done === "joined" && <p role="status" className="rounded-2xl border border-line bg-surface p-5"><strong>Thank you!</strong> Please keep Mimi Focus for at least 14 days.</p>}

          {done !== "signup" && done !== "joined" && (
            <form action="/api/testers" method="post" className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold">I want to test</h2>
              <Field id="email" label="Email of your Google account"><input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className={INPUT} /></Field>
              <Field id="name" label="Name (if you like)"><input id="name" name="name" maxLength={80} autoComplete="name" className={INPUT} /></Field>
              <Trap />
              <label className="mt-5 flex gap-3 text-sm leading-relaxed text-muted">
                <input type="checkbox" name="consent" value="yes" required className="mt-1 h-4 w-4 shrink-0 accent-lime" />
                <span>I am 18 or older. Lumo Labs may save my email address and name for this test, give the address to Google Play and write to me about the test. <Link href="/about#privacy" className="underline underline-offset-4 hover:text-lime">Privacy policy</Link></span>
              </label>
              <button className={SUBMIT}>Sign me up</button>
            </form>
          )}

          {mimiTest.joinUrl && done !== "joined" && (
            <form action="/api/testers" method="post" className="rounded-3xl border border-line p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold">We wrote to you already?</h2>
              <p className="mt-3 leading-relaxed text-muted">Join on Google Play with the same account, install the app, then tell us here.</p>
              <div className="mt-5"><Button href={mimiTest.joinUrl} variant="ghost">Join on Google Play</Button></div>
              <input type="hidden" name="step" value="joined" />
              <Field id="joined-email" label="Email of your Google account"><input id="joined-email" name="email" type="email" required maxLength={200} autoComplete="email" className={INPUT} /></Field>
              <Trap />
              <button className={SUBMIT}>I have joined</button>
            </form>
          )}

          <p className="text-sm leading-relaxed text-muted">To be taken off the list, write to <a href={`mailto:${site.contactEmail}`} className="underline underline-offset-4 hover:text-lime">{site.contactEmail}</a>.</p>
        </section>
      </div>
    </div>
  );
}

const INPUT = "mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3 text-text outline-none focus:border-lime";
const SUBMIT = "mt-6 w-full rounded-full bg-lime px-6 py-3 font-bold text-ink";

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return <div className="mt-5"><label htmlFor={id} className="block text-sm text-muted">{label}</label>{children}</div>;
}

/** Hidden from people and screen readers. Bots fill it in. */
function Trap() {
  return <div hidden><input name="website" tabIndex={-1} autoComplete="off" aria-hidden /></div>;
}
