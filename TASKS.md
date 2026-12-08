# Tasks

## 0. Planning
- [x] PRD.md, CLAUDE.md, TASKS.md, sources list
- [x] 120 articles planned across 7 topics (content/topics.json)
- [x] Style approved, then the quieter pass (2026-12-08): flat borders, Settings, topic rows, confetti every third day
- [ ] Database password in `.env.local` without the square brackets

## 1. Skeleton
- [x] Next.js project, tokens, fonts, light/dark
- [x] Schema with row level security
- [x] First push (owner)
- [ ] Push the latest commits (owner runs `git push`)
- [ ] Deploy to Vercel (owner connects it)

## 2. Accounts
- [x] iPhone install steps before signup, and in Settings
- [x] Progress kept in step across devices (tested locally)
- [x] Signup, login, recovery code, sessions, rate limit, password change

## 3. Reading
- [x] Home, reader, glossary, abbreviations, quiz, Predict, report an error
- [ ] Bookmark, Order it, Run it (not in this build)

## 4. Habit and map
- [x] Streak, weekly freeze, calendar, saved progress (tested)
- [x] Route popup, search and explore, Surprise Me, flow map
- [x] Weak spots and revision round
- [ ] Recall at 3 and 10 days (not in this build)

## 5. Reminders and offline
- [x] Manifest, service worker, offline reading, reminder settings and sender (tested rules)
- [ ] Supabase Cron set up (needs the live address)
- [x] Phone fixes, test-reminder button, service worker tests, local sender check
- [ ] Push verified on installed iPhone and Android (needs the live site; steps in README)

## 6. Android APK
- [ ] Signed APK, assetlinks, download link (needs the live address)

## 7. Content (205 now, then batches toward 365)
Articles ship as a static file, so there is no seed step.
- [x] 205 articles written (25 per topic, System design 30); validator passes (checked: false)
- [ ] The newest 70 are not compared with sources. The RBI link given for OTP and 3-D Secure (id 11988) is about housing finance, so it was not used
- [ ] Robotics articles are not compared with their sources (owner asked to save tokens); links only checked to respond, Medium, Fusybots and OpenCV refused the automated check
- [x] Code samples that can run here were run; links checked
- [ ] Source-by-source checking pass (owner: stop here, do not check the other 113): key facts of 7 networking articles compared with their sources, plus 6 updated from the owner's links; none marked checked, because not every sentence was compared
- [ ] Running count: 205 written / 0 checked

## 8. Final polish
- [ ] Colour moods contrast check; 360px and 1440px pass, empty and error states
- [ ] PRD acceptance checklist, Lighthouse 90+
