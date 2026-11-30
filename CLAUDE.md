# Series 7 Foundations

Nine interactive lessons that teach the investment ideas behind the largest part of the FINRA Series 7 exam. It is a static site: HTML, CSS, plain JavaScript and inline SVG. There is no framework, no build step, no server and no saved state.

## Who it is for

One learner who has passed the SIE, is new to financial markets, learns best from pictures, and studies about an hour a day, mostly on a phone. A separate commercial course (STC) supplies the practice questions. These lessons build the ideas underneath those questions. They do not replace the course.

## Rules that do not bend

1. **Original material only.** Never paste, or closely paraphrase, text or questions from STC or any other course provider. Never add their files to this repo. Citing a chapter number and title as a pointer is fine.
2. **This repo is public.** No names, employers, logins, account details or study scores, anywhere, including commit messages.
3. **Get the finance right.** Check exam facts against the FINRA Series 7 content outline (https://www.finra.org/sites/default/files/2025-10/Series_7_Content_Outline.pdf) or a primary source such as FINRA, the SEC, the MSRB or the Treasury. If you are not sure, say so and ask. Do not guess.
4. **Label made-up numbers.** If a lab uses illustrative figures, the lesson says so on the page.
5. **No outside requests and no storage.** The page loads nothing from another website and saves nothing in the browser. Quiz scores reset on reload on purpose.

## Commands

| Command | What it does |
| --- | --- |
| `npm test` | Checks every lesson's math and structure. Run it before every commit. |
| `npm run serve` | Serves the site at http://localhost:4173 for a look in the browser. |
| `npm run build:drive` | Writes one self-contained HTML file per lesson module to `dist/standalone/`. |
| `npm run build:text` | Writes a plain-text copy of every lesson to `text/`, for readers that cannot run the page, such as an AI tutor fetching a web address. These files are committed. `npm test` fails if they are out of date. |
| `npm run test:browser` | Clicks through every lab, glossary and quiz in a headless browser at phone width, on the site and on the standalone copies. Needs `npm run serve` running, Edge or Chrome installed, and Node 22 or later. |

There is nothing to install. Node 18 or later is the only requirement for everything except `npm run test:browser`.

## Layout

```
index.html            The shell: all CSS and design tokens, hash routing, course map and the
                      shared lesson kit (window.Foundations). It holds no lesson.
lessons/lesson-N.js   One module per lesson. Each registers itself with the shell.
sw.js                 Service worker. Network first, cache as the offline fallback. SHELL lists every file.
manifest.webmanifest  Makes the site installable. Relative paths only.
fonts/  icons/        Self-hosted fonts (SIL Open Font License) and app icons
text/                 Generated plain-text copies: index.txt (a guide), lesson-N.txt and all.txt. Do not edit by hand.
tests/check.mjs       Math and structure checks
tools/                Local preview server, the standalone-lesson builder, the plain-text builder
                      and the browser click-through
```

## How a lesson module works

```js
Foundations.register({
  id: 'lesson-4', n: 4,
  math: { /* pure functions: numbers in, numbers out, no DOM */ },
  html: `...the whole lesson as one HTML string...`,
  init(root, F) { /* wire sliders and chips, then call F.glossary(...) and F.quiz(...) */ }
});
```

- `index.html` loads each module with a script tag, then calls `Foundations.start()`, which creates `<article id="view-lesson-N">`, sets its HTML and calls `init`.
- `F` gives a lesson `el`, `usd`, `pct`, `quiz(box, questions)` and `glossary(box, terms)`.
- `F.quiz` adds a "Copy my results" button to every lesson. After at least one answer it puts one line on the clipboard, for example `Lesson 3, Interest rates and bond prices: 4 of 6. Missed: Q3 yield order at a premium, Q5 coupon interest in dollars.` If the browser refuses to copy, the line is shown in a box to copy by hand. Nothing is stored or sent. The line is built by `Core.resultLine` in `index.html`.
- Every number on screen comes from a function in `math`. The page reads from `math`. `math` never reads from the page.

## Lesson template

Every lesson has these parts, in this order:

1. **Header.** Eyebrow `Lesson N of 9 · about 15 minutes`, the title, and a two-sentence lede that states the big idea.
2. **Diagrams first.** Each `<section class="block">` has a heading, one or two plain sentences, and a `<figure class="fig">` with an inline SVG and a caption. Show the idea before explaining it.
3. **At least one lab.** A `.lab` panel with a slider or chips, live results, and an `.aha` sentence that says in words what the current setting shows.
4. **What to notice.** Three or four bullets.
5. **Client link.** Three `.client` cards that tie the idea to a recommendation for a kind of customer.
6. **Words to own.** `F.glossary` with at least eight terms. Definitions are one sentence.
7. **Check yourself.** `F.quiz` with exactly six questions, four options each, one answer, a `why` that teaches, and a `topic` of two to five words that names the question in the copied result.
8. **Endcard.** The STC chapters the lesson supports, the tracker topics, and the next lesson.
9. **Footer.** The standard study-aid line.

## Conventions

- **Phone first.** Design for 390px wide. Nothing scrolls sideways. Light and dark both work, because every color comes from a token in `:root`.
- **Plain words.** Short sentences. Define each term the first time it appears. One idea per section. US English.
- **Ids** in a lesson start with `lN-` (for example `l4-rate`). Look elements up through `root.querySelector`, never `document`.
- **CSS lives in `index.html`.** Reuse the existing classes (`.lab`, `.slider`, `.chip`, `.results`, `.bars`, `.clients`, `.notice`, `.endcard`, and the SVG classes `.d-t`, `.d-l`, `.d-s`, `.d-bar`, `.d-axis`). Add a new shared class there if one is needed. No `<style>` inside a lesson.
- **Color never carries meaning alone.** Gain and loss colors always come with a word, a sign or a position.
- **Diagrams.** Inline SVG, viewBox about 340 wide, `role="img"`, and an `aria-label` that says what the picture shows.
- **Lesson files are ASCII only.** Write other characters as `\uXXXX` in JavaScript strings or as HTML entities in the `html` block. This avoids encoding trouble on hosts that serve scripts without a charset.
- **No dependencies.** No npm packages, no CDN, no bundler.

## Adding a lesson

1. Copy the newest file in `lessons/` to `lessons/lesson-N.js` and rewrite it.
2. Add `<script src="lessons/lesson-N.js"></script>` above `Foundations.start()` in `index.html`.
3. Add `'lessons/lesson-N.js'` to `SHELL` in `sw.js`.
4. Check the title against the `LESSONS` list in the `core` script in `index.html`.
5. Turn the previous lesson's "comes next" line into a link: `<a href="#lesson-N">`.
6. Add known-value checks for the new `math` functions to `mathChecks` in `tests/check.mjs`.
7. Run `npm run build:text` to refresh the plain-text copies, then `npm test`. Then run `npm run serve` and, in a second terminal, `npm run test:browser`, which moves every control through every setting and answers every question in a real browser. Look at the lesson yourself at 390px in light and dark as well: the script checks that things work, not that they read well.
8. Commit. A push to `main` deploys the site through GitHub Pages.
9. Give the user the lesson's two addresses for the tutor: the interactive lesson (`#lesson-N`) and its plain-text copy (`text/lesson-N.txt`). Both go live with the push. `npm run build:drive` still makes single-file copies in `dist/standalone/` for anyone who wants a lesson as one file.

## Course plan

| # | Lesson | Covers | STC chapters | Status |
| --- | --- | --- | --- | --- |
| 1 | Owning vs. lending | What stocks and bonds are, and who gets paid first | 4, 5, 6 | Done |
| 2 | Risk and return | Why more return means more risk, and the kinds of risk | 14, 1 | Done |
| 3 | Interest rates and bond prices | The seesaw, yields, premium and discount | 5, 6, 8 | Done |
| 4 | The bond families | Corporates, Treasuries, agencies, and munis with their tax angle | 6, 7, 8 | Done |
| 5 | Stocks in depth | Common vs. preferred, dividends, rights and warrants | 4 | Done |
| 6 | Packaged products | Mutual funds, ETFs and annuities, and what they cost | 9, 10 | Done |
| 7 | Options | Rights vs. obligations | 12 | Done |
| 8 | The economy | The business cycle, the Fed, inflation, and what each does to prices | 15, 16 | Done |
| 9 | Matching investments to people | Objectives, time horizon, taxes, and suitable recommendations | 1, 2, 14 | Done |

STC chapters, for endcards (numbers and titles only): 1 Building an Investor Profile; 2 Customer Accounts; 3 Customer Communications; 4 Equity Securities; 5 Fundamentals of Debt; 6 Corporate Debt; 7 Municipal Debt; 8 U.S. Treasury and Government Agency Debt; 9 Investment Companies; 10 Variable Products; 11 Alternative Products; 12 Options; 13 Offerings; 14 Investment Risks, Returns and Disclosures; 15 Portfolio and Market Analysis; 16 Fundamental Analysis; 17 Orders and Trade Execution; 18 Margin; 19 Settlement and Regulatory Reporting; 20 Resolving Disputes.

Tracker topics, for endcards (use these exact names): Equity securities; Corporate debt; Municipal securities; US government and agency debt; Options; Mutual funds, ETFs and other investment companies; Variable annuities and insurance products; Direct participation programs, REITs and alternatives; Retirement and education accounts; Margin and account types; Suitability and recommendations; Taxation; Economics and securities analysis; New issues and the primary market; Trading, orders and settlement; Rules, communications and recordkeeping.

Exam facts used in the course: 125 scored questions, 3 hours 45 minutes, passing score 72%. Function 3 (investment information, recommendations, transfers and records) is 91 of the 125 questions.

## Backlog

Nothing is open. All nine lessons are built, each in its own module, and every quiz has the "Copy my results" button.

## Working in this repo

- **You are the owner's main partner on this course, not just its builder.** Make the content and teaching decisions yourself and explain them. Check every exam fact, figure and rule against FINRA, the SEC, the MSRB, the IRS, the Treasury or another primary source before using it, and cite the source when you report back. Ask the owner only about judgment calls and preferences, not facts you can check.
- **Read `private/context.md` at the start of a session if it exists.** It describes the learner, her study setup and decisions already made. It is gitignored. Never copy its contents into tracked files, lesson text or commit messages.
- Plan a lesson before writing it: list the big idea, the diagrams, the lab and its math, and the six questions. Share the plan first.
- Keep commits small and say what changed in plain words. Commit only when asked. `main` is the live site.
- If a test fails, fix the lesson or the number. Do not loosen the test to make it pass.
