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

  // Home page intro. One string per paragraph; the first one is set larger.
  intro: [
    "At Meta, I work on the data AI models learn from. I analyze what vendors send in, build automated checks that catch problems with it, and turn the results into metrics and reports that show vendors what to improve.",
    "I started there as an annotator and the job kept growing. I've built data pipelines in Python and SQL, turned business needs into dashboards, KPIs and databases, created agentic data, and onboarded new people, tracking their progress and fixing their IT issues.",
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
