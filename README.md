# SongYou website

The website for SongYou, the Android music app: **Your Music In Your Pocket.**

It has four public pages and one private dashboard:

| Path | What it is |
|---|---|
| `/` | Home: what SongYou is, its features and screenshots |
| `/download` | The latest APK, what's new, and how to install it |
| `/apps` | Our apps: SongYou and Mimi Focus, each with its download |
| `/about` | Why SongYou exists, contact, privacy policy and terms |
| `/admin` | Private dashboard of visits and downloads (password) |

Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide icons and Recharts. Visits and downloads are kept in Postgres (Neon) when it is live, and in a local file database on your own PC.

## Run it on your PC

```sh
npm install
cp .env.example .env.local   # then fill in ADMIN_PASSWORD, ADMIN_SECRET and ANALYTICS_SECRET
npm run dev                  # http://localhost:3000
```

Leave `DATABASE_URL` empty and the site keeps its data in `.data/` (not committed).

Before committing, run:

```sh
npx eslint .
npm run build
```

## Publish it (Vercel + Neon)

1. Create a free Postgres database on [Neon](https://neon.tech) and copy its connection string.
2. Import this repository on [Vercel](https://vercel.com).
3. In the Vercel project's **Settings → Environment Variables**, set:

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | The site's address, e.g. `https://lumo-labs.vercel.app`. Also keep `songyou.vercel.app` as a domain, without a redirect: installed SongYou apps update only from there |
   | `DATABASE_URL` | The Neon connection string |
   | `ADMIN_PASSWORD` | At least 12 characters |
   | `ADMIN_SECRET` | At least 24 random characters |
   | `ANALYTICS_SECRET` | At least 24 random characters |
   | `APK_DRIVE_LINK` | The Google Drive share link of the newest APK |
   | `MIMI_APK_DRIVE_LINK` | The same for Mimi Focus |

   For random text, run `openssl rand -hex 24`.
4. Deploy. The database table is created on the first visit.

The site refuses to start in production without `DATABASE_URL`, so data is never written to a throwaway disk.

## Ship a new version of the app

**Same version, new build** (a fix to the APK only):

1. Upload the new APK to Google Drive and share it as **Anyone with the link can view**.
2. In Vercel, project **songyou**, **Settings, Environment Variables**: edit `APK_DRIVE_LINK` and paste the new share link.
3. **Deployments**: open the latest one, **Redeploy**. The Download button now gets the new file.
4. If the file changed, also update its `sizeBytes` and `sha256` in `lib/releases.ts` (run `sha256sum` on the APK) and push. The app's in-app update refuses a file whose size or checksum doesn't match.

**New version** (new number, size or notes):

1. In `lib/releases.ts`, add the new release at the **top** of the list: version, file name, size in bytes, SHA-256 (`sha256sum` of the APK), date, notes, and `storage: { googleDrive: process.env.APK_DRIVE_LINK ?? "" }`.
2. Give the release below it its own Drive link in place of `process.env.APK_DRIVE_LINK`, so older versions keep working.
3. Update `APK_DRIVE_LINK` in Vercel as above, then push: Vercel deploys on its own.

The newest release is the one every Download button gets. Older releases stay listed on the Download page.

**Mimi Focus** works the same way: its releases are in `lib/apps.ts` and its newest Drive link is `MIMI_APK_DRIVE_LINK`. Its app asks `/api/update?app=mimi-focus`.

Releases can also be hosted on a public GitHub repository's Releases (set `storage: { github: true }` and `RELEASES_REPO`). The dashboard can then show completed downloads from GitHub's own counts. Drive gives no such count, so the dashboard shows download clicks only.

## Privacy

- No cookies for visitors. The only cookie is the dashboard sign-in.
- No raw IP addresses are stored. Each visitor gets an anonymous id made from their connection and browser, mixed with a secret that changes every day, so nobody can be followed from one day to the next.
- Bots are not counted. The analytics endpoint only accepts the site's own pages and refuses requests from other sites.
- Payments for "Buy me a coffee" go through the visitor's own UPI app; the site never sees them.

