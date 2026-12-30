# Lumo Labs website

The website of Lumo Labs and its Android apps, SongYou and Mimi Focus.

It has five public pages and one private dashboard:

| Path | What it is |
|---|---|
| `/` | Home: Lumo Labs and both apps |
| `/apps` | The list of our apps |
| `/songyou`, `/mimi-focus` | One page per app: features, download, what's new, install steps |
| `/about` | Who makes the apps, contact, privacy policy and terms |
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

   For random text, run `openssl rand -hex 24`.
4. Deploy. The database table is created on the first visit.

The site refuses to start in production without `DATABASE_URL`, so data is never written to a throwaway disk.

## Ship a new version of the app

1. Attach the APK to a new GitHub release of this repository:
   `gh release create songyou-v0.1.6 SongYou-v0.1.6.apk -R arjun-vs/songyou-website --title "SongYou 0.1.6"`
2. In `lib/releases.ts`, add the release at the **top** of the list: version, file name, size in bytes, SHA-256 (`sha256sum` of the APK), date, notes, and `storage: { githubTag: "songyou-v0.1.6" }`.
3. Push: Vercel deploys on its own.

The app's in-app update refuses a file whose size or checksum doesn't match, so update both if you ever replace an APK.

The newest release is the one every Download button gets. `/download` sends people to `/songyou#download`, because installed SongYou apps open it.

**Mimi Focus** works the same way: its releases are in `lib/apps.ts`, tagged `mimi-focus-v<version>`. Its app asks `/api/update?app=mimi-focus`.


## Add a new app

1. `lib/apps.ts`: add the app to `apps`, with its releases. Never change its `id` later: installed apps ask for updates with it. `/apps`, `/api/update?app=<id>`, `/api/download?app=<id>` and the counts work from this entry.
2. `public/apps/<id>.svg`: its icon. `public/screenshots/`: its screenshots.
3. `app/<id>/page.tsx` and `app/<id>/opengraph-image.tsx`: its page. Copy the ones in `app/mimi-focus/` and change the words and pictures.
4. `lib/config.ts`: add the page to `nav` and `publicPages`. Without `publicPages`, its visits are not counted and it is missing from the sitemap.
5. `app/admin/page.tsx`: add its name to `PAGE_NAMES`.
6. Words that name the apps one by one: `app/page.tsx` (home page), `app/apps/page.tsx` and `site.description` in `lib/config.ts`. Check that the privacy policy in `app/about/page.tsx` is also true for the new app.
7. Attach its APK to a GitHub release of this repository, tagged `<id>-v<version>`.

## How many people use SongYou

The app posts `{"app":"songyou","count":["now","day"]}` to `/api/count`; the dashboard shows the totals. The phone remembers which periods it was counted in, so no id is sent. Each server writes at most twice per half hour, so the free database can sleep in between. If Neon's free hours still run short, set `COUNT_NOW=off` in Vercel: the day, week and month totals go on.

## Privacy

- No cookies for visitors. The only cookie is the dashboard sign-in.
- No raw IP addresses are stored. Each visitor gets an anonymous id made from their connection and browser, mixed with a secret that changes every day, so nobody can be followed from one day to the next.
- Bots are not counted. The analytics endpoint only accepts the site's own pages and refuses requests from other sites.
- Payments for "Treat us to a chaya" go through the visitor's own UPI app; the site never sees them.

