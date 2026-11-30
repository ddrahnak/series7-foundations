# Series 7 Foundations

Nine short, visual lessons on the investment ideas behind the FINRA Series 7 exam: what stocks and bonds are, how risk and return trade off, why bond prices move when rates do, and so on. Each lesson has diagrams, a hands-on lab with sliders, a glossary and six check questions.

Three lessons are ready. Six more are planned.

This is an independent study aid. It is simplified on purpose, it is not affiliated with FINRA or any course provider, and it is not investment advice.

## Use it

Open the site on a phone or computer. On a phone, add it to the home screen and it opens like an app and works offline.

## Run it locally

Node 18 or later is the only requirement. There is nothing to install.

```
npm test          # check every lesson's math and structure
npm run serve     # preview at http://localhost:4173
```

## How it is built

A static site with no framework and no build step. `index.html` is the shell, and each lesson from Lesson 2 on is one file in `lessons/`. `CLAUDE.md` describes the lesson template, the conventions and the steps for adding a lesson.

## Deploy

The site is served by GitHub Pages from the root of the `main` branch. A push to `main` updates it.

## Fonts

Bricolage Grotesque, IBM Plex Sans and IBM Plex Mono are bundled in `fonts/` under the SIL Open Font License. The licence texts sit beside them.
