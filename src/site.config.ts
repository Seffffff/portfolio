/**
 * Everything personal lives here. Edit this one file and the whole
 * site updates — nav, footer, contact links, hero copy.
 */
export const SITE = {
  name: 'Seth Spaulding',
  role: 'Software/Data/Quality Engineer',
  location: 'Brooklyn, NY',
  email: 'sethspaulding912@gmail.com',
  github: 'https://github.com/Seffffff',
  linkedin: 'https://linkedin.com/in/sspauld4',

  description:
    'Software and data engineer in Brooklyn. I build data pipelines, analysis tools, and self-hosted infrastructure.',

  // The one-liner under your name on the home page.
  tagline:
    'I build data pipelines, analysis tools, and the infrastructure that runs them.',

  // Short intro paragraph on the home page.
  intro: `I currently work as a Data Labeling Analyst at Meta. I evaluate and analyze LLM training data and
    utilize Python and SQL to turn messy data into information people can make
    decisions from. Before that I was a Remediation Engineer at GE Aerospace and a QA Analyst at Enact Mortgage Insurance.
    Outside of work, I build things that scratch my own itches — TuneScope (an analyzation tool for musicians), a
    homelab network, and my recent hobby of building guitars. I also write about my work and hobbies on this site. 
    You can find me on GitHub and LinkedIn.`,

  nav: [
    { label: 'work', href: '/' },
    { label: 'projects', href: '/projects' },
    { label: 'writings', href: '/writings' },
    { label: 'resume', href: '/resume' },
  ],
} as const;
