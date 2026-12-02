/**
 * Public identity. Only add contact details that are approved for publication:
 * every empty value below is simply not rendered anywhere on the site.
 */

/**
 * The repository that holds the five browser tools. Every source link on the site is
 * built from these two values, so renaming the repository or its branch is one edit here.
 */
export const TOOLS_REPO = {
  url: "https://github.com/geopero123/Portfolio-setup",
  ref: "claude/five-utility-react-apps-ajzt9l",
} as const;

export const SITE = {
  url: "https://madebygio.dev",
  name: "madebygio",
  author: "Gio",
  fullName: "Giorgi Giorgashvili",
  role: "React Developer",
  location: "Tbilisi, Georgia",
  titleDefault: "Giorgi Giorgashvili - React developer in Tbilisi",
  /** Meta description for the home page. Keep it under 160 characters. */
  description: "Giorgi Giorgashvili (Gio) is a React developer in Tbilisi. Eight live projects, including Tempest Archive and browser tools that never upload your files.",
  languages: [
    { code: "ka", label: "Georgian (native)" },
    { code: "en", label: "English (B2-C1)" },
    { code: "de", label: "German (basic)" },
  ],
  ogImage: "/social-card.png",
  socials: {
    github: "https://github.com/geopero123",
    /** Full https://www.linkedin.com/in/... URL. */
    linkedin: "" as string,
    /** A plain address, e.g. "hello@madebygio.dev" (no mailto:). */
    email: "giorgi@madebygio.dev" as string,
  },
  /** Path to a résumé PDF in /public, e.g. "/giorgi-resume.pdf". */
  resume: "/giorgi-resume.pdf" as string,
  projectsRepository: `${TOOLS_REPO.url}/tree/${TOOLS_REPO.ref}`,
  /** This site's source: the branch that madebygio.dev is deployed from. */
  siteSource: "https://github.com/geopero123/portfolio/tree/master",
} as const;

export type Site = typeof SITE;

/** Link to a file or folder in this site's own repository. */
export const siteFile = (path: string) => `${SITE.siteSource.replace('/tree/', '/blob/')}/${path}`;

/** Contact channels that actually have a value, in order of preference. */
export const contactLinks = () => [
  SITE.socials.email && { kind: 'email', label: 'Email', value: SITE.socials.email, href: `mailto:${SITE.socials.email}`, external: false },
  SITE.socials.linkedin && { kind: 'linkedin', label: 'LinkedIn', value: SITE.socials.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), href: SITE.socials.linkedin, external: true },
  { kind: 'github', label: 'GitHub', value: SITE.socials.github.replace(/^https?:\/\//, ''), href: SITE.socials.github, external: true },
].filter(Boolean) as { kind: 'email' | 'linkedin' | 'github'; label: string; value: string; href: string; external: boolean }[];
