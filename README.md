# Psotek English (website version)

This folder is Psotek English (formerly English Engine), a free English-practice app for anyone. It has no sign-in and collects no data: all progress stays in each learner's browser. It is published at **https://psotnyjez.com** by Cloudflare, and every push to `main` goes live there automatically. The old GitHub Pages address still works while students move their progress.

## What's in the folder

| File | What it is |
| --- | --- |
| `src/psotek.html` | **The source**: the whole app in one file. Edit this, then run the build (below). Not published. |
| `index.html`, `app.js`, `extra.js` | The built app that people download. `app.js` is what the first screen needs; `extra.js` (Tenses, Grammar, Use it, Exam, Sounds, Game, Badges, Previous vocabulary) loads just after it. Don't edit these by hand. |
| `build.js`, `package.json` | The build: `npm install` once, then `node build.js src/psotek.html . --site`. Not published. |
| `vocab.json` | This month's words: 30 formal and 30 informal at each level from A1 to C2, 4 new ones every 48 hours, with Polish and Romanian help. |
| `vocab-archive/` | Previous months' word sets, shown under "Previous vocabulary". |
| `video.json`, `reading.json` | This week's six videos (one per level) and the reading. |
| `word-grove.html` | Word Grove: Word Hunt, Tile Rush and Crossplay. |
| `old-account.html`, `privacy.html` | Until 2 Dec 2026 former students can download or delete their old account data at /old-account; on 3 Dec the server deletes all of it. The privacy notice (EN/PL/RO) says no data is collected. |
| `classroom.html` | **Psotek Classroom** at /classroom: a private area for the teacher's own one-to-one students (the teacher adds, edits, pauses and archives students, sets their level, writes the class library and a syllabus per level, and orders, skips or adds classes in each student's course, and ticks "taught" after each lesson, gives homework and marks it, with an optional voice note, and prints a progress report for any dates; students sign in with Google or a personal key and see their syllabus and the classes they've had, do and hand in homework (speaking homework is recorded on the phone), read feedback in their inbox, ask the teacher questions, and choose email and phone notifications). `classroom-sw.js` and `classroom.webmanifest` let it be added to a phone home screen and show notifications. Homework files go in the R2 bucket `psotek-classroom` (`psotek-classroom-preview` for PR previews). Plain HTML, no build needed. |
| `classroom-theme.css`, `classroom-hedgehog.svg`, `classroom-hedgehog-head.svg` | The Classroom look (warm beige, pastel cards) and Psotek drawn as plain images for the sign-in page and header. The hedgehog images are made from the drawing code in `app.js`. Students can add a photo, a short bio and their goals on their page (`src/classroom-profile.js`); the side panels (classes attended, words learned, homework, weekly activity) come from `src/classroom-stats.js`; photos are kept in the private R2 bucket and only that student and the teacher can open them. |
| `src/worker.js`, `src/classroom.js`, `src/classroom-work.js`, `src/classroom-questions.js`, `src/classroom-notify.js`, `src/classroom-report.js`, `src/google.js` | The server (not published as files). `classroom.js` handles /api/class/* and checks on every request who is asking: only the teacher sees all students; a student only ever gets their own record. |
| `tests/` | Classroom tests (`classroom-access.mjs`, `classroom-stage2.mjs`, `classroom-stage3.mjs`, `classroom-stage4.mjs`, `classroom-stage5.mjs`, `classroom-stage6.mjs`, `classroom-stage7.mjs`, `classroom-stage8.mjs`, `classroom-profile.mjs`): run against `npx wrangler dev --local --var DEV_FAKE:1`. Not published. |
| `classroom-reading.js`, `classroom-reading.css`, `src/classroom-reading.js`, `fonts/` | **Reading**: short stories as cream cards with a drawing; the arrow opens the story, and at the end the student records a retelling. The teacher listens under **Reading** and sends corrections (text and/or a voice note). A story is for every student at a level, or for one student only (their page → Reading → "+ Story for …"). Recordings are private (R2) and follow the same 6-month rule as speaking homework. Font: Playfair Display (SIL Open Font License, `fonts/PlayfairDisplay-OFL.txt`). |
| `classroom-past.js`, `classroom-past.css`, `src/classroom-past.js` | **Previous classes and Previous homework**: older work for one student, as pastel tiles with files attached (PDF, Word, PowerPoint, Excel, photos, recordings; up to 30 MB each, 30 per tile; words and phrases on a tile count as words learned, and homework files count as homework handed in). The teacher adds and edits them on the student's page; the student sees them at the bottom of their page. Files are private (R2, `past/<studentId>/…`). |
| `content/stories/` | The ready-made Reading stories, ten per level (`a1.mjs` … `c2.mjs`, A1 ≈ 220 words up to C2 ≈ 610). The site adds new ones to the database by itself the first time Reading is opened after an update (`src/classroom-stories-seed.js`); each story is added only once, so edits stay and deleted stories stay deleted. `node content/stories/build-stories.mjs content/stories/<level>.mjs` checks a level and writes SQL, if you ever need to add them by hand. |
| `content/extra/` | Extra classes made for one student (for example `justyna-holidays.mjs`). `node content/extra/build-extra.mjs content/extra/<name>.mjs` checks the class like the library does (and refuses pair or group work: lessons are one-to-one) and writes a `.sql` file that puts it first in that student's course. Not published. |
| `src/classroom-schema.sql` | The Classroom tables (all named `cl_…`) in the D1 database. Run once before the Classroom is used: `npx wrangler d1 execute psotek --remote --file src/classroom-schema.sql` (safe to run again). |
| `favicon.*`, `icon-*.png`, `apple-touch-icon.png`, `site.webmanifest` | The Psotek icon in browser tabs and on phone home screens. |
| `_headers` | Lets browsers keep `app.js` and `extra.js` for a year (their links change with every build). |
| `.nojekyll` | Tells GitHub Pages to publish the files exactly as they are. |
| `wrangler.jsonc` | Cloudflare settings: the site name (`psotek`) and which folder to publish. |
| `.assetsignore` | Files Cloudflare should not publish (the source, the build and settings files, this README). |

The weekly video task and the monthly vocabulary task only change the `.json` files, so they never need the build.

Word lists: SCOWL, copyright 2000–2016 Kevin Atkinson, used with permission to copy, modify and distribute.
