/** Everything about SongYou the site shows, in one place. Change it here, not in the pages. */
export const site = {
  name: "SongYou",
  tagline: "Your Music In Your Pocket.",
  description:
    "SongYou is a free Android music app: a clean, personal way to play the music you love, with synced lyrics, moods and Android Auto.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  contactEmail: "arjunvs.dev@gmail.com",
  developer: "Developer",
  support: {
    /** Same UPI payee as the app's Support SongYou button. */
    upiId: "arjunvs.vs-9@okhdfcbank",
    payeeName: "Developer",
  },
};

export function upiLink() {
  const { upiId, payeeName } = site.support;
  return `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&cu=INR&tn=${encodeURIComponent("Support SongYou")}`;
}

export const nav = [
  { href: "/", label: "Home" },
  { href: "/download", label: "Download" },
  { href: "/apps", label: "Our apps" },
  { href: "/about", label: "About" },
];
