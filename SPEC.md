# SPEC.md: what must not break

Read this before you change anything. Each line is something real people rely on today. If a change would break one, stop and ask Shameen first. If you change one on purpose, update this file in the same PR.

After any change, walk the checks at the bottom.

## 1. Quiz flow (`quiz/index.html`)

- Setup screen: Practice or Exam mode, timer (none or seconds per question), and question count chips. Start builds a round.
- New rounds pick questions never seen first, then ones missed last time, then the oldest seen (`a2l-seen`).
- `?topics=a,b` limits the round to those topics. Lesson pages link here, so these keys must keep working: `basics,oil,fire`, `basics,tools,haul,service`, `plate,detect`. Don't rename topic keys in `T`.
- Four question types work: single, multi (select all), match, label.
- Practice mode shows right or wrong, the answer, the explanation and a "Read" pointer right away. Exam mode shows nothing until the end.
- A timer that runs out counts the question wrong and moves on.
- Exam + timer + 50 questions = a "full exam". Two full exams at 85% or better = "Test-day ready" (`a2l-ready`). The real test passes at 70%, so 70% is the pass line everywhere.
- "Job on hold": a run in progress is saved after every question (`a2l-resume`, 14 days) and offered back on the setup screen. Resume or start over both work.
- Results: score ring, pass tag, score by topic, review of every question, "Retry missed", "Job history" (last 30, `a2l-history`).
- XP, streak, days and level (`a2l-xp`, `a2l-best`, `a2l-days`, `a2l-last`) stay on the phone.

## 2. Claim your Tech Card (finish step)

- The first time a phone finishes a test, the score stays hidden until the form is sent. Email is required to see it. After that (`a2l-email` or `a2l-remind` set), the score shows right away.
- Form fields: first name, email, role chips, city, shop or school, "who sent you" chips, HVAC Pipeline opt-in checkbox.
- If the phone came from a buddy's link (`a2l-ref`), "who sent you" is hidden and filled with that tag. Founding readers also skip it and the opt-in.
- After a test, "Claim your Tech Card" is optional for phones that already sent their email.

## 3. Tags and the two Google Sheets

- Each phone gets one 5-digit tag (`a2l-tag`). It never changes.
- **Quiz finished form** gets a ping on every finish: score, right of total, topics. The Mode box reads like `Exam, 60s timer, full exam · TAG 12345 · FOUNDING · Shameen`. Keep `TAG ####` and the first name in that box. No email goes in this form.
- **Feedback form** gets the Tech Card claim and the feedback form. The name box reads like `Shameen · TAG 12345 · Tech · Baltimore · via Facebook · NEWSLETTER`.
- `NEWSLETTER` in the name box means they checked the HVAC Pipeline opt-in. Shameen adds those people to beehiiv by hand, so keep the word exactly.
- `CARD_IDS` holds Feedback form entry ids for tag, role, city, shop, source, newsletter. Blank means "fold it into the name box". Only fill one in after that question exists on the real form.
- Don't change the form URLs or `entry.` ids unless Shameen changes the forms. A wrong id fails silently and the row is lost.
- Sends use `no-cors` and never block the page. A failed send must not stop the score from showing.

## 4. Card, sharing and Founding Reader

- The Tech Card is drawn on a canvas: name, role, city, shop, tag, best score, full exams at 85%+, issued date, "IN TRAINING" or "TEST-DAY READY" stamp, and "Practice only. Not an EPA or ESCO card." Keep that line.
- "Save card" saves or shares the picture. "Text a buddy" shares a link with `?ref=TAG`.
- `?ref=TAG` is stored once (`a2l-ref`), never your own tag, then removed from the address bar.
- `?fr=pipeline` marks the phone as a founding reader (`a2l-founding`) only through `FR_END` (2026-12-31). After that date the link does nothing. Founding phones get the copper FOUNDING READER ribbon, the setup note, and FOUNDING on pings.
- The feedback form unlocks Unk's Service Report (`a2l-sr`) after every run.

## 5. Question bank (`quiz/questions.js`)

- Format: `T` topics, `R` where to reread, `Q` questions (`t`, `q`, `o`, `a`, `e`, `f:1`, plus `multi`, `match`, `label`).
- Question text (`q`) is the key for seen/missed history. Editing a question's wording resets its history. That's fine, just know it.
- `node quiz/check-bias.js` must show 35% or less for "right answer is the longest".
- The home page reads `Q.length` for the question count. Keep `questions.js` loadable on its own.

## 6. Other pages and tools

- Every page works at 400px wide, light and dark mode, no build step.
- Shared files load on every page: `assets/nav.css`, `assets/motion.*`, `assets/readaloud.js`; lessons also use `assets/jobsite.*`.
- `guide/index.html` keeps its meta description and FAQ schema.
- Every page keeps its link-preview tags (`og:` and `twitter:card`) in the head. They use full web addresses and one shared picture, `assets/img/share.jpg` (1200 x 630). It shows the cylinder upright and strapped, the way the course teaches it. If the site moves to a new domain, update `og:url` and `og:image` on every page.
- Tools keep their saved data keys: `a2l-n2-tests` (nitrogen log), `a2l-pt-ref` (PT chart). Renaming a key wipes what techs already saved.
- Nothing from Shameen's employer, no copied course material, no ReadIt product details. See CLAUDE.md rules.

## Checks before you push

1. `node quiz/check-bias.js` (35% or less).
2. Open `quiz/` in a fresh browser (private window). Run 5 questions in Practice. The score is hidden, the Tech Card form shows, email is required.
3. Send the form. Score shows and the card draws with the tag. Go back to setup: Job history lists the run.
4. Run another test. Score shows right away, no form.
5. Leave mid-test and reload. "Job on hold" shows and resumes.
6. Open `quiz/?topics=plate,detect` and `quiz/?ref=12345`. Topics limit, and "who sent you" is filled.
7. Check the page at 400px in light and dark mode.
