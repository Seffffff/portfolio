# Portfolio

My personal site, live at **[spaulding.website](https://spaulding.website)**.

Built with [Astro](https://astro.build)

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at [localhost:4321](http://localhost:4321).

## Where things are

- `src/site.config.ts`: name, links, home page intro, and the `writingsPublic` switch
- `src/data/career.ts`: every job. Feeds both the resume page and the guitar neck
- `src/content/projects`: one markdown file per project
- `src/content/work`: bigger things done at a job
- `src/content/writings`: posts

Work entries with `draft: true` and all of the writings show up in `npm run dev` only,
until they're published. HTML comments in markdown are stripped from the built site.

To add a resume download button, put the file at `public/seth-spaulding-resume.pdf`.
