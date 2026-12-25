/**
 * Every job, once. The resume page and the fretboard on the home page
 * both read from this file.
 *
 * `start` / `end` are 'YYYY-MM'. Leave `end` off for a current job.
 * `string` picks which guitar string the job sits on.
 */
export type StringId = 'ai' | 'security' | 'quality' | 'software' | 'data' | 'school';

// Top to bottom, like a tab. `open` is the MIDI note of the open string.
export const strings: { id: StringId; label: string; open: number }[] = [
  { id: 'ai', label: 'AI Data', open: 64 },
  { id: 'security', label: 'Security', open: 59 },
  { id: 'quality', label: 'Quality', open: 55 },
  { id: 'software', label: 'Software', open: 50 },
  { id: 'data', label: 'Data', open: 45 },
  { id: 'school', label: 'School', open: 40 },
];

export interface Job {
  id: string;
  title: string;
  org: string;
  via?: string;
  where?: string;
  start: string;
  end?: string;
  string: StringId;
  bullets?: string[];
  note?: string;
}

export const roles: Job[] = [
  {
    id: 'meta',
    title: 'Data Labeling Analyst II',
    org: 'Meta',
    via: 'via Tundra Technical Solutions',
    where: 'New York, NY (Remote)',
    start: '2024-09',
    string: 'ai',
    bullets: [
      "Evaluated and refined 1,500+ LLM coding responses for instruction-following, accuracy, and logical correctness, improving data quality for Meta's LLaMA models",
      'Authored technical documentation analyzing model behavior, output validity, and API data integrity, enabling data-driven evaluation and quality tracking over time',
      'Parsed, cleaned, and analyzed large-scale JSON model data using Python within ETL workflows to support evaluation frameworks for internal reporting and dashboards',
      'Built Python and SQL automation scripts supporting ad-hoc analysis and recurring reporting, reducing hours of manual data review per dataset',
      'Acted as liaison between engineering, vendors, and non-technical teams by translating business needs into queries, scripts, and repeatable data workflows',
      'Troubleshot onboarding and data access issues for 50+ annotators, tracking progress and coordinating resolutions to maintain delivery timelines',
    ],
  },
  {
    id: 'ge-aerospace',
    title: 'Remediation Engineer',
    org: 'GE Aerospace',
    via: 'via Sogeti USA',
    where: 'Cincinnati, OH (Remote)',
    start: '2021-09',
    end: '2023-10',
    string: 'security',
    bullets: [
      'Analyzed security and system data across 15+ applications, identifying 1,000+ vulnerabilities and prioritizing remediation using impact metrics',
      'Designed and implemented a new remediation/development workflow for incoming security projects, expanding the team from 2 to 6 developers; the process was deemed successful and expanded company-wide',
      'Communicated technical findings and risk metrics to engineers and non-technical stakeholders, enabling data-driven decisions',
      "Earned Sogeti's Delivery Excellence Award for standout remediation work, cross-team support, and workflow development; nominated by GE Aerospace",
    ],
  },
  {
    id: 'enact',
    title: 'Quality Assurance Analyst',
    org: 'Enact Mortgage Insurance',
    via: 'via Tata Consultancy Services',
    where: 'Raleigh, NC',
    start: '2019-06',
    end: '2021-06',
    string: 'quality',
    bullets: [
      'Led QA efforts for the Systems Integrations team, collaborating with developers and stakeholders to validate system behavior and data flows',
      'Executed and documented validation testing across APIs and integrated systems, ensuring data accuracy and consistency prior to and during production releases',
    ],
  },
];

export const freelance: Job[] = [
  {
    id: 'dataannotation',
    title: 'Data Annotator',
    org: 'DataAnnotation',
    start: '2024-03',
    end: '2024-09',
    string: 'ai',
    note: 'Analyzed, corrected, and tested language model outputs on coding and technical concepts: math, logic gates, data structures.',
  },
  {
    id: 'outlier',
    title: 'Data Annotator',
    org: 'Outlier AI',
    start: '2024-03',
    end: '2024-09',
    string: 'ai',
    note: 'Reviewed and annotated model output on programming, data structures, calculus, and general knowledge, verifying webpage summarizations and multi-step math reasoning.',
  },
  {
    id: 'mturk',
    title: 'Data Generator',
    org: 'Amazon Mechanical Turk',
    start: '2024-06',
    end: '2024-09',
    string: 'ai',
    note: 'Authored original coding problems and matching test-case sets for model training data.',
  },
];

export const earlier: Job[] = [
  {
    id: 'avidxchange',
    title: 'Software Development Intern',
    org: 'AvidXchange',
    start: '2018-06',
    end: '2018-08',
    string: 'software',
    note: 'Cashflow Management team. Shipped new features, fixed defects, and improved user interfaces.',
  },
  {
    id: 'pmmc',
    title: 'Data Analyst Intern',
    org: 'PMMC',
    start: '2018-02',
    end: '2018-05',
    string: 'data',
    note: 'Wrote SQL to manage, analyze, and present client data; maintained databases and reporting accuracy.',
  },
];

/**
 * What the fretboard shows. `what` is the short label on the neck; `title` and
 * `summary` go in the popup.
 */
export interface Note {
  org: string;
  what: string;
  title: string;
  summary: string;
  start: string;
  end?: string;
  string: StringId;
  href: string;
}

export const notes: Note[] = [
  {
    org: 'UNC Charlotte',
    what: 'CS degree',
    title: 'B.S. Computer Science',
    summary: 'Concentration in Cybersecurity, minor in Psychology.',
    // Started before 2018, so the note is already ringing when the neck begins.
    start: '2018-01',
    end: '2019-05',
    string: 'school',
    href: '/resume#education',
  },
  {
    org: 'PMMC',
    what: 'intern',
    title: 'Data Analyst Intern',
    summary: 'Wrote SQL to manage, analyze and present client data, and kept the databases and reports accurate.',
    start: '2018-02',
    end: '2018-05',
    string: 'data',
    href: '/resume#pmmc',
  },
  {
    org: 'AvidXchange',
    what: 'intern',
    title: 'Software Development Intern',
    summary: 'Shipped new features, fixed defects and improved the interface for the Cashflow Management team.',
    start: '2018-06',
    end: '2018-08',
    string: 'software',
    href: '/resume#avidxchange',
  },
  {
    org: 'Enact',
    what: 'QA analyst',
    title: 'Quality Assurance Analyst',
    summary:
      'Led QA for the Systems Integrations team. I wrote test plans for 75+ projects and ran 1,000+ test cases, making sure APIs and the data moving between systems were right before and during releases.',
    start: '2019-06',
    end: '2021-06',
    string: 'quality',
    href: '/resume#enact',
  },
  {
    org: 'GE Aerospace',
    what: 'remediation',
    title: 'Remediation Engineer',
    summary:
      'Fixed 1,000+ security findings across 15+ applications. I also reworked how fixes got done, which helped the team grow from 2 to 6 developers and was later adopted company-wide.',
    start: '2021-09',
    end: '2023-10',
    string: 'security',
    href: '/resume#ge-aerospace',
  },
  {
    org: 'Freelance',
    what: 'annotation',
    title: 'Data Annotator',
    summary:
      'Wrote coding problems and reviewed AI answers on code, math and computer science for DataAnnotation, Outlier AI and Amazon Mechanical Turk.',
    start: '2024-03',
    end: '2024-09',
    string: 'ai',
    href: '/resume#freelance',
  },
  {
    org: 'Meta',
    what: 'data pipelines',
    title: 'Data Labeling Analyst II',
    summary:
      'Started in annotation, then moved into data pipelines, dashboards and KPIs. Now I analyze vendor data for quality, and build the automated checks and reports that show vendors what to improve.',
    start: '2024-09',
    string: 'ai',
    href: '/resume#meta',
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmt = (ym: string) => `${MONTHS[Number(ym.slice(5)) - 1]} ${ym.slice(0, 4)}`;
export const when = (j: { start: string; end?: string }) =>
  `${fmt(j.start)} to ${j.end ? fmt(j.end) : 'now'}`;
