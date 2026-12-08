<img width="1170" height="2532" alt="image" src="https://github.com/user-attachments/assets/3a76ca86-f0f6-41ed-a6b6-50999633760f" /># Lexicon

One short tech read a day, for students and working professionals. Runs in the browser and installs as an app.
Drive link (for android APK) : https://drive.google.com/drive/folders/1HuG9EuiH6g6GLZc9KHIuHjyh9vGvrVh3?usp=sharing
Deployment : lexicon-final.vercel.app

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
npm run check:reminders  # the reminder sender, local app only
```

## Put it online (Vercel)

1. Import the GitHub repository at vercel.com.
2. Add the variables from `.env.local`: `DATABASE_URL`, `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `CRON_SECRET`, and `APP_URL` set to the site's https address.
3. Deploy.
4. In the Supabase SQL editor, run `db/cron.sql` with your address and cron secret filled in. This sends the reminders.

## Phones

- **iPhone:** open the site in Safari, Share, Add to Home Screen. Sign up inside the installed app. Reminders need iOS 16.4 or newer.
- **Android:** open in Chrome and choose Install app.
### Check reminders on a real phone

Do this after the site is live, on one iPhone and one Android phone.

1. Install the app (steps above), open it from the home screen and log in.
2. Open settings (your initial, top right) and tap **Turn on reminders**. Allow notifications.
3. Tap **Send a test reminder**. It should appear within a few seconds. If it fails, the message shows the push service's code.
4. Lock the phone, send another, and tap it. Lexicon should open.
5. Set a reminder time a few minutes ahead and do not read that day. It should arrive within 15 minutes of that time (needs `db/cron.sql`).
6. Read an article, then set another time ahead. Nothing should arrive.

If scheduled reminders do not arrive but the test does, look at the cron job: `select * from cron.job_run_details order by start_time desc limit 5;`

- **Android APK:** needs the live address first. Then `npx @bubblewrap/cli init --manifest https://<your-site>/manifest.webmanifest` and `npx @bubblewrap/cli build`. Put the signing fingerprint in `public/.well-known/assetlinks.json`. Back up the keystore and never commit it.

## Layout

`app/` pages and API, `components/` screens, `lib/` rules shared by app and server, `db/` SQL, `content/` articles, `design/` the original prototype.
