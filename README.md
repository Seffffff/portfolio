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
