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
  // Links work here: <a href="/projects/name">text</a>
  intro: [
    "I work with the coding data Meta's latest AI models learn from. I analyze what vendors send in, build automated checks that catch problems with it, and turn the results into metrics and reports that show vendors what to improve.",
    "I started there creating and reviewing coding data, checking that each response understands the prompt, follows instructions, passes its test cases, and is good code.",
    "Then the job kept growing. I've coded 10+ Python data pipelines and tools from scratch, including the databases, ETL, KPI calculations, and dashboards that turn business needs into automated insights for non-technical teams, whatever the topic. I've also created agentic data for those same models and onboarded new people, tracking their training progress, fixing IT issues, and familiarizing them with annotation workflows.",
    'Outside of work I build things that pique my interest: a <a href="/projects/tunescope">music analysis app</a>, a <a href="/projects/homelab">homelab</a> on two Raspberry Pis, and lately, guitars.',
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
