/** Everything about Lumo Labs the site shows, in one place. The apps themselves are in lib/apps.ts. */
export const site = {
  name: "Lumo Labs",
  tagline: "Small, free Android apps from Kerala",
  description: "Lumo Labs makes free Android apps: SongYou for your music and Mimi Focus for your study time. No ads, no account.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  contactEmail: "lumolabsdev@gmail.com",
  support: {
    /** Same UPI payee as the app's Support SongYou button. */
    upiId: "arjunvs.vs-9@okhdfcbank",
    payeeName: "Developer",
  },
};

/** The Lumo Labs group on Telegram, for requests and news of all apps. The same invite as in SongYou. */
const invite = "0hbanL7LJ7g0OTM1";
export const telegram = { invite, url: `https://t.me/+${invite}` };

/** The closed test of Mimi Focus on Google Play. */
export const mimiTest = {
  /** Members of this Google Group may join the test. Anyone can join the group. */
  groupUrl: "https://groups.google.com/g/mimi-focus-testers",
  /** The "Join on the web" link from Play Console. */
  joinUrl: "https://play.google.com/apps/testing/app.mimi.study",
};

/** A UPI payment link. Without an amount, the visitor types one in their UPI app. */
export function upiLink(amount?: number | null) {
  const { upiId, payeeName } = site.support;
  return `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&cu=INR&tn=${encodeURIComponent(`Support ${site.name}`)}${amount ? `&am=${amount}` : ""}`;
}

export const nav = [
  { href: "/apps", label: "Our apps" },
  { href: "/songyou", label: "SongYou" },
  { href: "/mimi-focus", label: "Mimi Focus" },
  { href: "/about", label: "About" },
];

/** The public pages: in the sitemap, and the only ones whose visits are counted. */
export const publicPages = ["/", "/apps", "/songyou", "/mimi-focus", "/mimi-focus/testers", "/mimi-focus/privacy", "/about"];
