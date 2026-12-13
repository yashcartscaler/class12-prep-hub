# Class 9–12 Study Hub

All-in-one study app for CBSE **Classes 9, 10, 11 and 12**. After logging in, a student picks a class,
then a stream (Classes 11 and 12) and a board or entrance mode (JEE, NEET, NDA, CA, CUET, CLAT).

- **Class 9:** the new 2026-27 NCERT books (Ganita Manjari, Exploration, Understanding Society, Kaveri, Ganga),
  taught the fun way: a story for every chapter, fun facts, memory tricks, jokes, XP and levels, daily missions,
  and a quiz battle against Robo.
- **Class 10:** Maths, Science, Social Science, English and Hindi A or B for the 2027 board exam (Phase 1 from
  16 February 2027), plus a JEE/NEET foundation challenge.
- **Class 11:** every stream, with school-exam notes and an early start on JEE, NEET and other entrance exams.
  Commerce students also get the **Journal Entry Lab** (Tests tab): run a small shop for three months,
  pass 24 journal entries and watch the ledger and trial balance update.
- **Class 12:** boards and entrance exams with notes, NCERT, PYQs, papers and mocks.
- **Level practice** (Tests tab, every class and stream): pick a chapter or a topic, then Easy, Medium or
  Hard. Each level has 10 questions (MCQ, fill in the blank, one-word, numerical, assertion–reason, short,
  long and case-based), and every wrong answer adds one more question, up to 10 extra.
- **AI Saathi** (AI tab, and a button under every answer): ask a doubt, get any question explained,
  get a written answer checked with marks, or make a study plan. Free, 20 questions a day per phone, answers in
  Hinglish, English or Hindi. It needs a one-time setup (see "AI Saathi setup" below); until then it says "coming soon".
- **Works like a study app:** on a phone, five tabs sit at the bottom (Home, Padhai, Tests, Revise, AI), with search,
  streak and profile at the top; on a laptop the same sections are in the side menu. Search (🔍, or the `/` key)
  finds chapters, topics, formulas, notes, questions and pages. Home has a "Continue learning" card and quick buttons.
- **Every chapter is a course:** steps in order (story for Class 9, topics, notes, video lesson, formulas or key facts,
  NCERT questions, practice, PYQs, chapter test), each with "Mark as done" and a progress bar. The video step opens
  the free NCERT Official YouTube channel and explains the DIKSHA QR codes in NCERT books; it needs internet.
- **My results** (Tests tab): score trend, accuracy by subject, the chapters to fix first, time per question and a
  report for every test.
- **Study session** (Home): study in rounds of 50 or 25 minutes. Learn (the chapter's next part) → Practice
  (10 questions that get harder when you get them right and easier when you don't) → Quick quiz (5 questions, 2 of
  them from chapters done before) → Fix mistakes (this round's wrong answers plus old ones from the Revision list),
  then a 10- or 5-minute break. A bar at the bottom shows the round's timer on every page. After 4 rounds in a day
  it suggests a 30-minute break, and after 11 pm it suggests sleeping first.
- **Study time & goal** (Home): a daily goal (1 to 6 hours), minutes studied each day, a 12-week calendar, records
  and a weekly report. Time counts only while a study page is open and in use (a touch, key or scroll in the last
  2½ minutes), or while a test, a study round or the Focus timer runs. Menus, games, breaks and idle time do not count.
- **XP, levels, missions and medals for every class:** XP for questions, course steps, finished chapters, tests,
  study rounds and minutes studied; levels from Starter to Legend; three daily missions; Bronze, Silver and Gold
  medals for each chapter's course (half the steps, all the steps, all the steps plus 80%). Celebrations with
  confetti, a soft sound and a buzz on Android phones. Sound can be turned off on the Study time page, and there is
  no confetti when the phone asks for less motion. Class 9 keeps its own fun levels and missions.
- **Videos inside the chapter:** the Video lesson step opens a YouTube search (NCERT Official, or all of YouTube).
  Paste the link of a video you like and it plays right there in the chapter every time (YouTube's privacy-enhanced
  player, no API key). Needs internet; in the saved one-file version videos open on YouTube instead.
- **Notes suno:** a 🔊 button on every chapter's notes (and on the Short notes page) reads the notes aloud with the
  phone's own voice, part by part, highlighting each line. Pause, skip, speed 0.8× to 1.5×. Hindi text uses a Hindi
  voice if the phone has one. Study sessions offer it in the Learn step.
- **Healthy-study reminders:** an eye break (20-20-20) after every 20 minutes of study, a break reminder after 50
  minutes in a row, a sleep reminder after 11 pm (after 10 minutes of late study, once a night) and a "well done,
  rest now" at 6 hours a day. Small cards that never block the page, not shown during a timed test. Each can be
  turned off on the Study time page.
- **Friends & leaderboard** (Profile menu, and the 🔔 at the top once you have a profile): an optional online profile
  for ages 13 and up, with an avatar picked from 48 emojis and 8 colours (no photos). A leaderboard of everyone's study
  time (last 7 days) and streak; search by name or @username; friend requests, with a notification for the other
  person; and chat between friends. Safety: if either person is under 18, requests and chat only work between people
  born at most 3 years apart; the birth year is never shown; links, phone numbers, emails, social media IDs and rude
  words are blocked; block, report and moderator tools; a chat is deleted 30 days after its last message; anyone can
  hide from the leaderboard or delete their profile. It needs a free database (see "Friends setup" below); until
  then the page says Friends are not switched on.
- **Streak freeze:** a missed day doesn't break the streak if a freeze is left. Everyone starts with 1, earns 1 for
  every 7 days in a row, and can keep 2. The Study corner shows frozen days with ❄️.
- **JEE and NDA sections for droppers** (class page, below Class 9–12): the Class 11 and Class 12 syllabus together,
  with no school or board pages. JEE: Physics, Chemistry and Maths of both classes, Main and Advanced. NDA: Maths of
  both classes, English for NDA (new NDA-style practice) and GK, plus an SSB interview guide and a fitness log. Both
  have a full-syllabus tracker, a drop-year roadmap and the official 2027 dates with an eligibility check.
  Class 11 + JEE and Class 12 + JEE (and NDA) stay as they were.
- **Keeping the exam dates current:** the official dates (checked on 11 December 2026 from NTA, jeeadv.ac.in and
  UPSC) are in `TRKCAL` in `js/app.js` (in the one-folder version: `app.js`). When new dates are announced, change
  them there. The roadmap and countdowns move on by themselves as the days pass.

Made by **Yash** and **Bhavishya**. The Y and B on the open book in the logo are our initials.

It is a static website with no build step. The only server code is in the `api` folder: `api/ai.js` (AI Saathi)
and `api/social.js` (Friends & leaderboard), two small Vercel functions. It can be installed on a phone as an app and
opens without internet after the first visit (AI Saathi and Friends need internet).

## Folder map

| Path | What it is |
| --- | --- |
| `index.html` | The page: every screen of the app |
| `style.css` | All styles (dark neon, light and classic dark looks) |
| `js/app.js` | The app's main code |
| `js/auth.js` | Student accounts (kept on each device) |
| `js/math.js` | Draws formulas as real fractions, powers and roots (leaves accounting short forms like A/c, b/d and c/d as plain text) |
| `js/*.js` | Question banks, notes, NCERT, diagrams and generators. `index.html` holds a list of them (the "data map") with the classes that need each file, so a student's phone downloads only the files for their own class |
| `js/c9.js`, `js/c10.js`, `js/c11x.js` | Class 9, Class 10 and Class 11 subjects: notes, questions, stories and generators |
| `js/tq-9.js` … `js/tq-12.js` | Topic-wise practice questions, one file per class (10+ per chapter, with Assertion–Reason, 2-mark, 3-mark, long-answer and case-based questions). `tq-12.js` also has the entrance-exam extras (reasoning, quant, GK, law) and the Class 12 topic lists |
| `js/tq2-9.js` … `js/tq2-12.js` | More practice questions for chapters that had few, one file per class: every chapter without a number-question maker has at least 20 questions. They only add questions, so saved progress and bookmarks keep working |
| `js/formulas-lower.js` | Chapter-wise formula and key-fact sheets for Class 9 and 10 Maths, Science and Social Science, and grammar and writing sheets for English and Hindi |
| `js/hing-9.js`, `js/hing-10.js`, `js/hing-11.js` | "Hinglish mein samjho" explanations for Classes 9, 10 and 11, one file per class: a short Roman-Hinglish summary of every chapter in every subject except Hindi (Hindi notes are already in Hindi). Class 12 has its own in `js/hing.js` |
| `js/gen-lower.js` | Number-question makers for Level practice: Classes 9–11 Maths, Science, Physics, Chemistry, Accountancy, Economics and Geography, plus Class 12 Accountancy, Economics and Aptitude. Each one makes a fresh question with new numbers every time |
| `js/ncex-9.js`, `js/ncex-10.js`, `js/ncex-11.js` | NCERT corner for Classes 9–11, one file per class: reworded NCERT textbook questions with model answers for every chapter of Classes 10 and 11, and important questions for each chapter of the new Class 9 books |
| `js/pdfjs.js`, `js/pdfjs-worker.js` | PDF viewer for the paper library (pdf.js 3.11.174) |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-32.png`, `og-image.jpg` | App icons, favicon and the link-preview picture `og-image.jpg` (1200×630, about 100 KB: WhatsApp only shows small pictures) |
| `mark.svg`, `mark-simple.svg`, `logo-dark.svg`, `logo-light.svg` | Logo files: `mark.svg`, `logo-dark.svg`, `logo-light.svg` |
| `01-home.webp` … `06-me.webp` | Screenshots shown when someone installs the app |
| `manifest.json` | Lets phones install the app (name, icons, colours) |
| `sw.js` | Makes the app open offline; always fetches fresh files when online. It saves the files every class needs when installed, and the files of the student's own class as soon as the page tells it which ones those are |
| `privacy.html` | Privacy policy (Google Play asks for its link) |
| `vercel.json` | Security headers for Vercel |
| `api/ai.js` | AI Saathi's server part (a Vercel function at `/api/ai`). It sends a student's question to Cloudflare Workers AI and returns the answer. The Cloudflare key is read from Vercel's Environment Variables, never from a file. Nothing a student sends is saved or logged. Must stay inside an `api` folder |
| `api/social.js` | Friends & leaderboard's server part (a Vercel function at `/api/social`): profiles, leaderboard, search, friend requests, chat, block, report and moderator tools. It keeps its data in an Upstash Redis database; the database address and key are read from Vercel's Environment Variables, never from a file. Passwords are stored only as salted scrypt hashes. Must stay inside an `api` folder |
| `tools/` | `make_sw.py` rewrites `sw.js` if the list of files changes (it reads the data map in `index.html`); `build_single_file.py` makes a one-file offline copy with every class inside |

## Put it online (GitHub + Vercel)

1. Upload everything in this folder to your GitHub repository (folders included). The `api` folder must stay
   a folder named `api` (see "Uploading the api folder" below if your upload drops folders).
2. On vercel.com choose **Add New → Project**, pick the repository and press **Deploy**.
   Framework preset: **Other**. Build command and output directory: leave empty.
3. Every time new files are pushed to the repository, Vercel publishes them automatically.

## Install as an app

Open the site in Chrome on Android and tap **Install** on the Home screen card (or ⋮ → **Install app**).
On iPhone, open it in Safari and tap Share → **Add to Home Screen**.

## Google Play (Android app)

Package the live site with PWABuilder (pwabuilder.com → Package for stores → Google Play).
Its download includes `assetlinks.json`: put it in this repository at `.well-known/assetlinks.json`, then add the
SHA-256 fingerprint from Play Console → App integrity → App signing key certificate.
Keep the signing key file and its passwords private: never put them in this repository.

## AI Saathi setup (free, about 10 minutes, once)

AI Saathi uses Cloudflare Workers AI on its **free plan**: 10,000 "Neurons" a day, about 300–500 answers in total
for all students together. When they run out, AI Saathi says so and starts again at 5:30 AM India time (00:00 UTC).
On the free plan nothing can ever be charged: just never upgrade to "Workers Paid". The model is Google's Gemma 4
(Apache 2.0 licence). Cloudflare does not keep the questions and does not use them to train AI models.

1. **An adult (parent or teacher) makes the Cloudflare account** at dash.cloudflare.com/sign-up. Cloudflare's
   services are not meant for people under 18. No card is needed. Keep the account on the Free plan.
2. In the Cloudflare dashboard open **Workers AI** → **Use REST API** and copy the **Account ID**.
3. On the same page choose **Create a Workers AI API Token** → **Create API Token** → **Copy API Token**.
   This token can only use Workers AI. Never paste it in a chat, a file, GitHub or WhatsApp.
4. Vercel → your project → **Settings → Environment Variables**. Add two variables (Production and Preview):
   - `CF_ACCOUNT_ID` = the Account ID
   - `CF_API_TOKEN` = the token
5. Vercel → **Deployments** → ⋯ next to the newest one → **Redeploy**. (New variables only work after a redeploy.)
6. Open the site's **AI Saathi** page (`/#ai`). It should say **AI chalu hai**. If it does not, open
   **"App banane walon ke liye: kya baaki hai?"** on that page: it names the step that is still missing.
   - "jald aa raha hai": a variable is missing, or you did not redeploy, or `api/ai.js` was not uploaded.
   - "code: key": the Account ID or token is wrong. Copy them again (no spaces).
   - Answers often say "der laga di": Vercel → Settings → Functions → turn **Fluid compute** on.

Optional variables: `AI_OFF` = `1` switches AI Saathi off at once (redeploy after adding it).
`AI_MODEL` uses another Cloudflare model, for example `@cf/openai/gpt-oss-20b` (the code already falls back to
it by itself if Gemma 4 ever stops being available).

What the app does to keep it safe for students: a one-time note with a tick before first use; 20 questions a day
per phone; every answer is labelled AI and says to check with NCERT; phone numbers and email addresses are blocked
before sending; study-only rules for the AI; a caring reply with the Tele-MANAS helpline (14416) if a student
writes about hurting themselves; nothing is saved.

## Friends setup (free, about 5 minutes, once)

Friends keeps profiles, friends and chats in an **Upstash Redis** database, added through Vercel on its **free plan**:
256 MB of data and 500,000 database commands a month. A student who studies with the app open uses about 70 commands
an hour, so the free plan covers roughly 7,000 study hours a month for everyone together (for example, about 45
students studying 5 hours every day). Keeping the Friends page or a chat open uses more. If the month's commands run
out, the Friends page says Friends are resting until next month; the rest of the app keeps working. On the free plan
nothing is charged: never add a card and never switch the database to a paid plan. The Vercel Hobby plan (free)
includes 1,000,000 function calls a month and is for non-commercial use only.

1. **An adult (parent or teacher) does these steps** and keeps the database on the Free plan.
2. vercel.com → your project → **Storage** → **Create Database** → **Upstash for Redis** → choose the **Free** plan
   and a region close to India (for example Mumbai, if offered) → **Create**.
3. Choose **Connect to project** (Production and Preview). Vercel adds `KV_REST_API_URL` and `KV_REST_API_TOKEN`
   to the project's Environment Variables by itself (some accounts get `UPSTASH_REDIS_REST_URL` and
   `UPSTASH_REDIS_REST_TOKEN` instead: either pair works). Never copy them into a file, a chat, GitHub or WhatsApp.
4. Optional, for moderators: Settings → Environment Variables → add `ADMIN_KEY` = a long secret password (16 or more
   characters) that only the moderators know. In the app: Friends → My profile → **Moderator tools** shows reports and
   can block (ban) or unblock a profile. Without `ADMIN_KEY` there are no moderator tools.
5. Make sure `api/social.js` is in the `api` folder on GitHub, then Vercel → **Deployments** → ⋯ → **Redeploy**.
6. Open the site's Friends page (`/#social`). It should show **Log in** and **Create account**. If it still says
   Friends are not switched on: a variable is missing, you did not redeploy, or `api/social.js` was not uploaded.
   "The Friends server's database key is not right" means the variables were changed by hand: connect the database
   to the project again.

Optional variable: `SOCIAL_OFF` = `1` switches Friends off at once (redeploy after adding it). Profiles and chats
stay in the database until you turn it back on.

What the app does to keep it safe for students: online profiles are for ages 13 and up; avatars instead of photos;
the birth year is private and only used for the age rule (under 18: requests and chat only between people born at
most 3 years apart); chat only between friends, with links, phone numbers, emails, social media IDs and rude words
blocked; block and report on every chat (a report keeps the last 30 messages for the moderators for 90 days); chats
are deleted 30 days after their last message; anyone can hide from the leaderboard or delete their profile, even a
profile the moderators blocked.

## Uploading the api folder

Vercel only runs `ai.js` and `social.js` when they are inside a folder named `api`. If you upload with "choose your
files", the folder is skipped, and then AI Saathi and Friends cannot work (opening `/api/ai` or `/api/social` on the
site shows a 404 page instead of a short `{"on": …}` answer).

- **On a computer:** GitHub → your repository → **Add file → Upload files** → drag the whole `api` folder from the
  zip onto the page → **Commit changes**.
- **On a phone:** **Add file → Create new file** → type `api/readme.txt` as the name (typing the `/` makes the
  folder) → type anything → **Commit changes**. Open the new `api` folder → **Add file → Upload files** → choose
  `ai.js` and `social.js` → **Commit changes**.

Check it: open `https://class12-prep-hub.vercel.app/api/ai` and `https://class12-prep-hub.vercel.app/api/social`.
`{"on":false,"why":"setup"}` means the file is there and only the setup (variables + Redeploy) is left;
an answer with `"on":true` means it works.

## Secrets

The secrets are the Cloudflare token for AI Saathi (`CF_API_TOKEN`), the Friends database key (`KV_REST_API_TOKEN`,
added by Vercel when the database is connected) and the moderator password (`ADMIN_KEY`). They go only into
Vercel → Project → Settings → Environment Variables, never into any file here.

## Adding a new data file

Add the file to the data map near the end of `index.html` (the `<script type="application/json" id="datamap">` list):
`["my-file.js", "*"]` for every class, or `["my-file.js", "10"]` / `["my-file.js", "11,12"]` for some classes.
Keep the order: a file that adds questions to a subject must come after the file that creates that subject,
so question numbers (ids) never change. Then run `python3 tools/make_sw.py .` to refresh `sw.js`.
