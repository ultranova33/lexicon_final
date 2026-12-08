# Lexicon

One short tech read a day for CS students. Runs in the browser and installs as an app.

## Run it on your computer

Needs Node 22 or newer and a `.env.local` (see `.env.example`).

```
npm install
node scripts/make-secrets.mjs   # adds missing keys to .env.local
npm run db:setup                # creates the tables (safe to re-run)
npm run build
npm start                       # http://localhost:3000
```

`npm run dev` also works, but offline mode and install only run in a real build.

## Checks

```
npm run content      # validates all articles
npm run typecheck
npm test             # streak, freeze, reminder, revision, search and input rules
npm run check:api    # accounts and saved progress, against a running app and the database
```

## Put it online (Vercel)

1. Import the GitHub repository at vercel.com.
2. Add the variables from `.env.local`: `DATABASE_URL`, `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `CRON_SECRET`, and `APP_URL` set to the site's https address.
3. Deploy.
4. In the Supabase SQL editor, run `db/cron.sql` with your address and cron secret filled in. This sends the reminders.

## Phones

- **iPhone:** open the site in Safari, Share, Add to Home Screen. Sign up inside the installed app. Reminders need iOS 16.4 or newer.
- **Android:** open in Chrome and choose Install app.
- **Android APK:** needs the live address first. Then `npx @bubblewrap/cli init --manifest https://<your-site>/manifest.webmanifest` and `npx @bubblewrap/cli build`. Put the signing fingerprint in `public/.well-known/assetlinks.json`. Back up the keystore and never commit it.

## Layout

`app/` pages and API, `components/` screens, `lib/` rules shared by app and server, `db/` SQL, `content/` articles, `design/` the original prototype.
