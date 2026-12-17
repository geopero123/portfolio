interface ExperienceEntry {
  role: string;
  organization?: string;
  period: string;
  description: readonly string[];
  stack?: readonly string[];
}

export const experience: readonly ExperienceEntry[] = [
  {
    role: 'Independent developer (freelance)',
    organization: 'madebygio.dev',
    period: '2026 - now',
    description: ['Design, build and deploy my own products, each live on its own domain.'],
  },
  {
    role: 'Full-stack developer',
    organization: 'Development team, working under a senior developer',
    period: '2023 - now',
    description: [
      'Helped build and maintain SaaS products used by thousands of businesses: Eat App (restaurant and hotel reservations), zInspector (property inspections, 40,000+ property managers) and Elite EXTRA (last-mile delivery software).',
      'Built front-end and back-end features, fixed bugs and shipped updates to live products.',
    ],
    stack: ['Laravel', 'PHP', 'JavaScript', 'React'],
  },
  {
    role: 'Full-stack developer',
    organization: 'An online booking platform for sports venues',
    period: 'Oct 2025 - Nov 2026',
    description: [
      'Worked on a Georgian platform for booking football pitches, tennis courts and bowling lanes online, with live availability, card payment and SMS confirmation.',
      'Built landing pages and popup modals, worked on backend features and fixed bugs across the stack.',
    ],
    stack: ['Next.js', 'MUI', 'Laravel', 'PHP'],
  },
];

interface EducationEntry {
  name: string;
  detail: string;
  href?: string;
}

export const education: readonly EducationEntry[] = [
  {
    name: 'The Complete 2024 Web Development Bootcamp',
    detail: 'Udemy, Dr. Angela Yu, 61.5 hours, Jul 2024',
    href: 'https://ude.my/UC-830e1231-341a-42cf-b090-92af0cb4b624',
  },
  {
    name: 'Mziuri programming school',
    detail: 'C++, algorithms, programming contests, from 2019',
  },
];
