# Daily lessons — how the automation adds content

The site is static: `index.html`, `style.css`, `app.js` (built-in lessons, dictionary, app code) and
`content.js` (daily lessons). Every push to `main` deploys to https://englii.app via Vercel.

## Rules
- The built-in lessons in `app.js` are frozen. Never add lessons to `app.js`; daily lessons always go in `content.js`.
- Add new lessons ONLY to the end of `EXTRA.lessons` in `content.js`. Never reorder, edit or delete
  existing lessons: lesson links (`#lesson-N`) depend on their position.
- New dictionary words go in `EXTRA.words`; plural/past forms go in `EXTRA.forms` (`"banks": "bank"`).
  Do not re-add a word that already exists in `app.js` or `content.js`.
- Write every article in your own words. Never copy sentences from news sites or books. Facts only,
  checked against the sources you list in `src`. No quotes longer than a few words.
- NO POLITICS AT ALL (the owner's firm rule). Never write about politics, governments, rulers, royal families,
  parliaments, elections, political movements, national/independence days' political history, wars, conflicts,
  sanctions or diplomatic relations — above all anything political about Kuwait or any Arab country. Do not mention
  rulers or political figures even in passing; a lesson about a celebration covers its customs only.
- Also avoid crime, religious debates, medical advice and investment advice.
- OWNER'S CONTENT RULES (firm, apply to lessons, quizzes, photos, image prompts and Instagram):
  - No lessons about Christmas or any religious holiday, and nothing about religions, faiths or beliefs.
  - No lessons about singers, music stars or pop/entertainment celebrities.
  - Never mention Israel or Iran, and never write anything that touches either of them negatively.
  - Nothing that could break laws against antisemitism or against insulting religions and beliefs.
  - No women's fashion topics.
  - Photos and image prompts: no women in revealing or immodest clothing; prefer objects, places, hands
    or modestly dressed people.
- Run `node scripts/validate.js` and fix every error before committing.

## Categories (`c`) and levels (`l`)
| c | Category | Topics |
|---|----------|--------|
| 0 | Success Stories | the history of well-known companies and founders, and company news (new products, anniversaries, expansions) |
| 1 | Banks & Finance | how banks, central banks, Islamic finance, payments, savings, insurance and markets work; financial news explained simply; history of money and interest |
| 2 | World Cultures | food, festivals, customs, languages, architecture and traditions around the world, including the Gulf and Kuwait |
| 4 | News | non-political news only: science, space, technology, environment and nature, weather, health research (no medical advice), sport results and records, inventions and human-interest stories |
| 5 | Artificial Intelligence | how AI works, using AI tools well, AI in daily life and work, and recent AI news (products, research, companies) — no politics or regulation debates |
| 3 | Coffee | the history of coffee, bean types and origins, drinks and how to prepare them, historical stories, coffee culture (including Arabic coffee), and coffee news (prices, harvests, producers, cafés) |

| l | Level | Badge | Length |
|---|-------|-------|--------|
| 0 | Beginner | 3 | 7–8 short paragraphs, 170+ words, simple sentences |
| 1 | Intermediate | 5 | 8 paragraphs, 240+ words |
| 2 | Advanced | 7 | 8–9 paragraphs, 280+ words |

## Lesson format
```js
{
  c: 1, l: 1, d: "2026-12-18",
  a: ["bank", "chart"],                             // cover illustration: 1-2 motifs from art.js (see list below)
  t: "Title in English, Title Case",
  src: "Based on reporting by Reuters and the Central Bank of Kuwait website.",
  p: ["Paragraph 1", "Paragraph 2", "..."],
  v: ["word1", "word2", "word3", "word4"],          // 4-6 words that appear in the text
  q: ["Discussion question 1", "... 5 total"],
  f: ["Further discussion question 1", "... 5 total"]
}
```

Optional comparison tables, shown under the article (use them for numbers that are easier to compare in a grid):
```js
  tb: [{ t: "Table title", h: ["Column 1", "Column 2"], r: [["row label", "1,000"], ["...", "+108"]], n: "Optional small note" }]
```
The first column is the row label; a cell starting with `+` is shown in orange and one starting with `−` in blue.

Optional charts (simple bar or line, drawn under the article) and practice problems (shown as their own exercise, with a hidden answer):
```js
  ch: [{ t: "Chart title", type: "bar", x: ["1M", "3M"], y: [2.31, 2.63], u: "%", min: 0, n: "Optional note" }],  // type: bar | line; min: optional axis start
  ex: [{ q: "Problem text", a: "Answer line 1\nAnswer line 2" }]
```

## Dictionary entry format
```js
words: {
  liquidity: ["/lɪˈkwɪdəti/", "n.", "السيولة", "how easily something can be turned into cash",
              ["Banks must keep enough ", " to pay their customers."]]
}
```
`[IPA, part of speech (n. v. adj. adv.), Arabic translation, simple English definition, [text before, text after]]`.
The example sentence is shown as before + **word** + after.

## Cover illustrations (`a`)
Every lesson card shows a drawn cover made from 1–2 motifs defined in `art.js`. Pick the motifs that best fit the topic:
`newspaper, robot, chip, satellite, sun, cup, beans, box, chair, gear, car, jar, coins, bank, chart, house, teapot, glass, bubbles, globe, dallah, tent, tablet, book, scales, ship, scroll, quill, goat, finjan, mountain, espresso, dripper`.
If none fits well, a new motif may be added to `MOTIFS` in `art.js` (simple flat SVG drawn in a 120×120 box, using the palette `p.a`, `p.d`, `p.l`). Never use logos, brand marks or real people.

## Instagram "Word of the day" (every two days)
- `python3 scripts/ig_card.py` makes `ig/<date>-<word>.jpg` (1080×1350) and `ig/<date>-<word>.txt` (caption) from the newest lesson that has a photo, skipping words already in `ig/posted.json`.
- After the owner approves a post: commit the image to `ig/` (so it has a public URL on englii.app), publish, then run `python3 scripts/ig_card.py --word <word> --record` and commit `ig/posted.json`.
- Never post without the owner's explicit approval in that session. English only, no politics, no religion.
- Replaced from 2026-12-29 by the illustrated carousel below (kept for reference).

## Instagram illustrated carousel (every two days, from 2026-12-29)
- One theme of everyday places per post (airport, supermarket, café...), 3–6 slides. Each slide is an original
  watercolor-style illustrated scene (1024×1024, made with OpenAI images via Zapier) with a title + IPA and 10–14
  labelled objects, each with its IPA, and a small "englii.app" mark. No brands, modest people, owner's content rules apply.
- Files: `ig/<date>-<theme-slug>-<n>.jpg` and `ig/<date>-<theme-slug>.txt` (caption). Used themes are listed in `ig/scenes.json`.
- Check every word and IPA in every image before sending it to the owner. Publish (as one carousel) only after his explicit yes.

## Hidden lessons
To take a lesson off the site, add `"hide": true` to it in content.js. Never delete or reorder lessons: links use their position. Hidden lessons are skipped everywhere (lists, search, home, Instagram).
Do not write lessons about religious holidays (for example Christmas).

## Lesson photos (required for every new lesson)
- Every new lesson needs a real photo like the others: free stock photos only (Unsplash, Pexels or Pixabay), objects, places or hands; follow the OWNER'S CONTENT RULES for people.
- Save it as `img/lessons/lesson-N.jpg` (960×720, JPEG quality ~82) and a thumbnail `img/lessons/t/lesson-N.jpg` (480×360), where N is the lesson's position in the full list (base lessons + EXTRA.lessons).
- Add N to the photo index list in `app.js` (search for "lesson photos (img/lessons/lesson-N.jpg)"), and add the photographer's name and Unsplash photo id to `PHOTO_CREDIT` just below it (the credit shows in small text on the photo).
- Unsplash trick when the shell can't download: open `https://unsplash.com/photos/<id>/download?w=960` in the browser to learn the image ID, then open `https://images.unsplash.com/<photo-id>?w=960&h=720&fit=crop&q=85` in a 960×720 browser window; the page capture is the finished photo.

## Picture-dictionary posters
- Each lesson can show a vocabulary poster under the Vocabulary exercise: `img/posters/lesson-N.jpg` (1080×1350, JPEG ~80).
- Also save a 900×1125 WebP copy as `img/posters/w/lesson-N.webp` (the page loads this lighter version).
- To add one, save the file and add N to the poster index list in `app.js` (search for "picture-dictionary posters"). The owner supplies the posters; do not generate them.

## Arabic translation (required)
The site has an English/Arabic switch (globe button). Lessons stay in English; their Arabic translation lives in `i18n/ar.js`, keyed by the exact English lesson title.
- For every NEW lesson, add to `i18n/ar.js`: its title in `AR.t`, and a full entry in `AR.l` with `p` (one Arabic paragraph per English paragraph, same order), `q` and `f` (one Arabic line per question, same order).
- Backfill: each run, also add full `AR.l` entries for 3 older visible lessons that do not have one yet, newest first, until every visible lesson is translated. Every lesson title must always be in `AR.t`.
- Write natural Modern Standard Arabic, faithful to the English. Keep names, brands and numbers as in the English. Follow the OWNER'S CONTENT RULES.
- New interface text in `app.js` must get its Arabic in `i18n.js` (`UI` for text, `ATTR` for aria-labels/placeholders).
- After editing, bump `?v=` in the `loadAR` script URL in `i18n.js` and the cache name in `sw.js`.
