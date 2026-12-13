# A2L Course

Shameen's own HVAC education site. Shameen is an HVAC service tech with about 20 years in the field, a journeyman license, EPA 608 Universal, ESCO A2L certification (passed 2026-11-28), and is an ESCO proctor. This site starts with A2L refrigerants and will grow into a training platform for techs, trade programs and community colleges.

Shameen is learning to build with Claude. Explain each step in plain words, keep messages short (Shameen reads on a phone), and say what you changed and how to see it.

## What's here

- `index.html`: landing page for the A2L course (the front door). Reads the question count from `quiz/questions.js`.
- `guide/index.html`: "A2L Refrigerants Explained for Techs", the public guide page, written in Shameen's voice. It has a meta description and FAQ schema so search engines and AI answers can find it.
- `lessons/`: course map, plus one folder per lesson (warm-up, short lesson with drawings, explain-it-back, lesson quiz link `quiz/?topics=...`).
- `quiz/index.html`: A2L practice exam with Practice and Exam modes, an optional timer, explanations, a score by topic, retrying missed questions, streaks and XP. A run in progress is saved on the device (`a2l-resume`, 14 days) and offered back as a "Job on hold" card. The score shows after the "Claim your Tech Card" step, once per device (`a2l-email`): name, email, role, city, shop or school, who sent you, HVAC Pipeline opt-in. It draws a wallet-size practice card (`a2l-card`) they can save or text to a buddy. Each phone has a 5-digit tag (`a2l-tag`) that rides on every finish ping (in the Mode box, with first name) and every form, so the two sheets match; a shared link carries `?ref=TAG` (`a2l-ref`). HVAC Pipeline founding readers get `?fr=pipeline` (works through `FR_END`, 2026-12-31; `a2l-founding`): a copper FOUNDING READER ribbon on the card, a note on the setup screen, and FOUNDING on their pings. `CARD_IDS` holds Feedback form entry ids for the new questions; blank ones get folded into the name box. New tests pick questions not seen yet first, then missed ones (`a2l-seen`), and a "Job history" list under Start shows finished tests with date, mode and score (`a2l-history`, last 30).
- `quiz/questions.js`: the question bank. `T` holds the topics; `R` where to reread; `Q` holds the questions (`t` topic, `q` question, `o` options, `a` index of the right option, `e` explanation, `f:1` to show a CHECK flag; also `multi`, `match` and `label` types). `quiz/check-bias.js` checks answer lengths (run with node).
- `tools/nitrogen/`: nitrogen standing-test log. Saves pressure, outdoor temp, time and rounded GPS spot in localStorage (`a2l-n2-tests`), corrects for temperature, and looks up past outdoor temps from Open-Meteo.
- `tools/recovery-tank/`: recovery cylinder fill check. Typed-in WC, TW, scale (lb + oz), psig, test date. Stop point = TW + lower of 80% WC and 80% of volume at 130°F (liquid density table in the page). Drawn example stamp and scale with made-up numbers. Warnings: overfill, liquid full, psig, A2L tank, retest, mixing.
- `tools/pt-chart/`: "Snap the bottle" PT chart. Photo of the cylinder label is read in the browser with Tesseract.js (jsDelivr, loads on first photo) to find the refrigerant name; tap chips as backup. PT data (bubble/dew every 5°F, -40 to 150°F) was computed with CoolProp 8.0 and is inlined. Quick psig to sat temp and temp to psig lookup. Last pick in localStorage (`a2l-pt-ref`).
- `cheat-sheet/`, `words/` (glossary), `about/`: reference pages. `assets/nav.css` is the shared menu. `assets/jobsite.css` + `assets/jobsite.js` hold the shared lesson look (header, LCDs, hang tags, reading gauge). `assets/motion.css` + `assets/motion.js` (on every page) add the scroll flip-in, 3D tilt, press and scene motion. `assets/readaloud.js` adds a "Read it to me" button (phone's built-in voice) to lessons, the guide (`data-read="article"`) and each quiz question. `assets/img/hero-van-*.jpg` is the home header: Shameen's own van photo in blue tint, serial blurred.
- `SPEC.md`: what must not break, plus the checks to run before pushing. Read it before any change.
- `DESIGN.md`: colors, fonts, layout, reusable pieces and the publish checklist. Read it before building or changing a page.
- `CHECKS.md`: every fact still to confirm. Add new CHECK items there.

The site is plain HTML, CSS and JavaScript with no build step. Keep it that way until there's a real need, such as logins.

## Rules

- **Read SPEC.md first:** before editing anything, read `SPEC.md`. It lists what must not break (quiz flow, Tech Card step, tags and sheet formats, Founding Reader link). Run its checks before you push, and update it in the same PR when you change one of those on purpose.
- **Keep out:** anything from Shameen's employer, including customer, building and site names, unit tags, serial numbers, work orders, coworker names, and company forms or photos.
- **No copied course material:** don't copy ESCO or any other publisher's questions, text, or manufacturer manual pages. Write original questions in plain words, and link to sources instead of copying them.
- **Facts:** use public sources (EPA, ASHRAE 15/15.2/34, UL 60335-2-40/-2-89, DOT CFR 49). Mark anything not yet confirmed with `f:1` or a CHECK note, and tell Shameen. Rules change, so put a date on rule claims.
- **No answer-length giveaways:** the right answer should not be the longest option. Keep right and wrong options about the same length, and make wrong options near misses (a close number, a mixed-up term), not silly ones. Run `node quiz/check-bias.js` after adding questions; it should show 35% or less.
- **Voice:** first person, plain, short sentences, the way a tech explains it on the job. Wrong answer choices should reflect real mistakes techs make, with a reason why someone would pick them.
- **Phone first:** every page has to work at 400px wide, in light and dark mode.

## Roadmap

1. Put the site live on Shameen's own domain (GitHub Pages or Netlify).
2. Add lesson pages from Shameen's study notes (sent after each study session), with field stories.
3. Add spaced repetition, so missed questions come back days later.
4. Later: student logins and an instructor dashboard with class scores by topic, for schools and programs.
5. Later: more courses (master's exam prep, LG VRF, AAON), plus Spanish versions.
