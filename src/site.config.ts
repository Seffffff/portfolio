/**
 * Everything personal lives here. Edit this one file and the whole
 * site updates: nav, footer, contact links, home page copy.
 */
export const SITE = {
  url: 'https://spaulding.website',
  name: 'Seth Spaulding',
  role: 'Software/Data/Quality Engineer',
  location: 'Brooklyn, NY',
  email: 'sethspaulding912@gmail.com',
  github: 'https://github.com/Seffffff',
  linkedin: 'https://linkedin.com/in/sspauld4',

  description:
    'Software and data engineer in Brooklyn. I build data pipelines, analysis tools, and self-hosted infrastructure.',

  // Home page intro. One string per paragraph.
  intro: [
    "I'm a Data Labeling Analyst at Meta. I evaluate LLM training data, and use Python and SQL to turn messy data into information people can make decisions from.",
    'Outside of work I build things that scratch my own itches: a music analysis app, a homelab on two Raspberry Pis, and lately, guitars.',
  ],

  // Writings always show in `npm run dev`. Set this to true to put them
  // on the public site too.
  writingsPublic: false,

  nav: [
    { label: 'Projects', href: '/projects' },
    { label: 'Writings', href: '/writings' },
    { label: 'Resume', href: '/resume' },
  ],
} as const;
