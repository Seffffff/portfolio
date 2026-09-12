# Portfolio

Personal site built with [Astro](https://astro.build). Static output, no framework
runtime shipped to the browser.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output -> dist/
npm run preview    # serve the built site locally
```

## Where things live

```
src/
├── site.config.ts          <- name, email, links, hero copy. Edit this first.
├── layouts/Base.astro      <- header, footer, <head>, fonts
├── components/
│   └── ProjectCard.astro
├── pages/
│   ├── index.astro         <- home
│   ├── resume.astro        <- work history (edit the arrays at the top)
│   └── projects/
│       ├── index.astro     <- project list
│       └── [...slug].astro <- individual project page template
├── content/projects/       <- one .md file per project
└── styles/global.css       <- all styling, tokens at the top
public/
└── favicon.svg
```

## Adding a project

Copy `src/content/projects/_template.md` to a new file. The filename becomes the
URL — `wingspan.md` -> `/projects/wingspan`. Fill in the frontmatter:

```yaml
---
title: Wingspan
blurb: One sentence for the card and the page subtitle.
order: 3          # lower sorts first
status: wip       # active | shipped | ongoing | wip
stack: ['Go', 'SQLite']
repo: https://github.com/you/wingspan
demo: https://wingspan.example.com
draft: false      # true hides it from the site entirely
---
```

Then write the body in markdown. That's the whole workflow — no code changes,
no registering it anywhere.

Sections that work well: **What it is / Why I built it / How it works /
Challenges / What's next**. The challenges section is the one that makes a
project page worth reading.

## Before you publish

- [ ] Fill in the `TODO` blocks in `tunescope.md` and `homelab.md` (they render
      as yellow callouts so you can't miss them)
- [ ] Drop your resume PDF at `public/seth-spaulding-resume.pdf` — the Download
      button on `/resume` already points there
- [ ] Set your real domain in `astro.config.mjs`
- [ ] Add screenshots to project pages: put images in `public/` and reference
      them as `![alt](/screenshot.png)`

## Deploying

**Cloudflare Pages** or **Netlify** — connect the repo, and they auto-detect
Astro. Build command `npm run build`, output directory `dist`. Push to main and
it redeploys.

For **GitHub Pages**, set `site` and `base` in `astro.config.mjs` and use the
official Astro Pages action.
