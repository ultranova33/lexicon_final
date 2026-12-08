# Decisions

Choices made where the spec left room, or where a simpler option won.

1. **One page app.** Screens are hash routes (`#/read/<slug>`), so a single cached page works offline and back buttons still work. Replaces the page list in the original spec.
2. **Articles ship as a static file**, built from `content/` (`public/data/content.json`). No `articles` table or seed step. Every article is available offline.
3. **Streak and freeze are computed from the reads**, so there is no `streak_days` or `freezes` column to drift out of step. The server records which day each read counts for; one tested module applies the rule on server and device.
4. **Offline reads queue on the device** and sync later. Each has an id, so sending twice counts once. Reads older than 60 days are not accepted.
5. **Weak spots** are quiz questions answered wrong. A right answer later clears them. The revision round takes the oldest mistakes first, then random questions from articles already read.
6. **No daily topic** (owner, 2026-12-08). Today's card suggests a different topic each day, at its earliest unread stop, with "Pick something else". The unused `track` column stays in the database.
7. **The route popup opens by itself only on a jump ahead** (from Explore, Surprise Me or the map).
8. **All articles are shown** with no checking label (owner, 2026-12-08), although most were not compared with sources. This relaxes amendment 4. "Report an error" is on every article.
9. **Article length stays as it is** (owner, 2026-12-08), about 300 words.
10. **Not in this build:** diagrams (owner), spaced recall at 3 and 10 days, Order it / Run it / Incident blocks, bookmarks, sharing a Daily Byte, level preference.
11. Secrets are `DATABASE_URL`, the two VAPID keys and `CRON_SECRET`. Sessions are random tokens stored as hashes, so no `SESSION_SECRET` is needed.
12. **Sync across devices by asking the server** (on open, on return, every 20 seconds), not Supabase Realtime. Realtime would need a browser key and read policies on the tables, which breaks the server-only rule, and our logins are not Supabase logins.
13. **Sign up limit by network** reuses the `login_attempts` table with a hashed address, so no schema change.
