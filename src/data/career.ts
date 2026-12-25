/**
 * Every job, once. The resume page and the fretboard on the home page
 * both read from this file.
 *
 * `start` / `end` are 'YYYY-MM'. Leave `end` off for a current job.
 * `string` picks which guitar string the job sits on.
 */
export type StringId = 'ai' | 'security' | 'quality' | 'software' | 'data' | 'school';

// Top to bottom, like a tab. `open` is the MIDI note of the open string.
// Drop C: C G C F A D, low to high.
export const strings: { id: StringId; label: string; open: number }[] = [
  { id: 'ai', label: 'AI Data', open: 62 },
  { id: 'security', label: 'Security', open: 57 },
  { id: 'quality', label: 'Quality', open: 53 },
  { id: 'software', label: 'Software', open: 48 },
  { id: 'data', label: 'Data', open: 43 },
  { id: 'school', label: 'School', open: 36 },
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
    // Written as result first, then how: "Did X, measured by Y, by doing Z".
    bullets: [
      'Enabled non-technical teams to get automated insights on a wide range of topics by coding 10+ Python pipelines and tools from scratch, including databases, ETL, KPI calculations, and linked dashboards',
      'Made Excel and nested JSON data queryable in SQL by building end-to-end Python pipelines that ingest, clean, and normalize it, then load it into Hive tables for reporting',
      'Cut manual review for 30+ reviewers down to flagged anomalies by automating checks for duplicates, missing values, malformed records, and invalid conversation logic',
      "Improve the quality of vendor data used to train Meta's models by analyzing it, running automated checks, and reporting back to vendors on what to fix",
      'Informed quality and staffing decisions across 10+ projects by turning operational data into handling-time, failure-rate, and calibration metrics for 50+ reviewers',
      'Shaped vendor comparisons and workflow decisions by evaluating 1,500+ LLM coding responses and AI-agent scenarios for instruction following, prompt understanding, test cases, and code quality',
      'Kept delivery on schedule by onboarding annotators, tracking their progress, and resolving access and IT issues for a group of 50+',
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
 * What the fretboard shows. `label` is the second line on the neck (`labelSmall`
 * replaces it on phones); `title` and `summary` go in the popup. `kind` sets the color.
 */
export interface Note {
  org: string;
  label?: string;
  labelSmall?: string;
  kind: 'full-time' | 'side' | 'school';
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
    label: 'CS Degree (2019)',
    kind: 'school',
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
    label: 'Data Analyst (Intern)',
    labelSmall: 'Data (Intern)',
    kind: 'side',
    title: 'Data Analyst Intern',
    summary: 'Wrote SQL to manage, analyze, and present client data, and kept the databases and reports accurate.',
    start: '2018-02',
    end: '2018-05',
    string: 'data',
    href: '/resume#pmmc',
  },
  {
    org: 'AvidXchange',
    label: 'Software Development (Intern)',
    labelSmall: 'Software (Intern)',
    kind: 'side',
    title: 'Software Development Intern',
    summary: 'Shipped new features, fixed defects, and improved the interface for the Cashflow Management team.',
    start: '2018-06',
    end: '2018-08',
    string: 'software',
    href: '/resume#avidxchange',
  },
  {
    org: 'Enact',
    label: 'QA Analyst',
    kind: 'full-time',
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
    label: 'Remediation Engineer',
    kind: 'full-time',
    title: 'Remediation Engineer',
    summary:
      'Fixed 1,000+ security findings across 15+ applications. I also reworked how fixes got done, which helped the team grow from 2 to 6 developers and was later adopted company-wide.',
    start: '2021-09',
    end: '2023-10',
    string: 'security',
    href: '/resume#ge-aerospace',
  },
  {
    org: 'Data Annotation (Freelance)',
    kind: 'side',
    title: 'Data Annotator',
    summary:
      'Created coding problems and checked AI-written code for instruction following, prompt understanding, test cases, and quality, for DataAnnotation, Outlier AI, and Amazon Mechanical Turk.',
    start: '2024-03',
    end: '2024-09',
    string: 'ai',
    href: '/resume#freelance',
  },
  {
    org: 'Meta',
    label: 'Data Labeling Analyst II',
    kind: 'full-time',
    title: 'Data Labeling Analyst II',
    summary:
      'Started in annotation, creating and reviewing coding data. Then I coded databases, ETL pipelines, KPI calculations, and dashboards from scratch for non-technical teams. Now I analyze vendor data for quality, and build the automated checks and reports that show vendors what to improve.',
    start: '2024-09',
    string: 'ai',
    href: '/resume#meta',
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmt = (ym: string) => `${MONTHS[Number(ym.slice(5)) - 1]} ${ym.slice(0, 4)}`;
export const when = (j: { start: string; end?: string }) =>
  `${fmt(j.start)} to ${j.end ? fmt(j.end) : 'now'}`;
