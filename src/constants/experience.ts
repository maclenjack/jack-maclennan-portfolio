/**
 * Represents a single work experience entry.
 *
 * @property id - Unique identifier for the experience.
 * @property title - Company or role title.
 * @property subtitle - Position or role subtitle.
 * @property description - Summary of responsibilities and achievements.
 * @property imageSrc - Path to an image or logo for the experience.
 * @property href - Internal route to the experience detail page.
 * @property technicalSkills - Technical skills used in this role.
 * @property softSkills - Soft skills demonstrated.
 * @property startDate - Start date in YYYY-MM format.
 * @property endDate - End date in YYYY-MM format, or 'present' for current roles.
 * @property lastModified - ISO date when the experience metadata/content was last updated.
 * @property keyResponsibilities - Key responsibilities and achievements for this role.
 */
export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  href: string;
  technicalSkills?: string[];
  softSkills?: string[];
  startDate: string;
  endDate: string;
  lastModified?: string;
  keyResponsibilities?: string[];
}
/**
 * Static list of all experiences displayed in the portfolio.
 * Exported so components can render experience cards or detail pages.
 * Ordered chronologically (most recent first).
 */
export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'electoral-commission',
    title: 'Electoral Commission',
    subtitle: 'Casual Processing Officer - Overseas Operations',
    description:
      'Processed overseas voting applications in a high-accountability environment, following strict procedures to ensure accuracy and compliance. Collaborated with a diverse team to meet tight deadlines, resolved discrepancies, and handled confidential records responsibly.',
    imageSrc: '/experience/electoral-commission.jpg',
    href: '/experience/electoral-commission',
    technicalSkills: ['Standard Operating Procedures', 'Data Processing', 'Quality Assurance'],
    softSkills: [
      'Teamwork',
      'Problem-solving',
      'Communication',
      'Attention to Detail',
      'Adaptability',
      'Time Management',
      'Public Sector Experience',
      'Confidentiality'
    ],
    keyResponsibilities: [
      'Processed overseas voting applications following strict standard operating procedures',
      'Collaborated with a diverse team to meet tight turnaround goals and maintain accuracy',
      'Investigated and resolved discrepancies by checking details carefully and escalating edge cases',
      'Communicated clearly with team members across different workflow stages to prevent errors',
      'Adapted quickly to shifting priorities and workflow bottlenecks to fill gaps across the team',
      'Handled sensitive information and confidential records responsibly in a high-accountability environment'
    ],
    startDate: '2026-10',
    endDate: '2026-11',
    lastModified: '2026-12-08'
  },
  {
    id: 'independent-developer',
    title: 'Independent Developer & Consultant',
    subtitle: 'Full-Stack Developer & Consultant',
    description:
      'Designed and deployed a full-stack CRM application, managing end-to-end development from initial planning to Vercel hosting. Handled direct helpdesk debugging, user onboarding, and post-launch support to resolve operational feedback and ensure system reliability. Configured backend database schemas and queries using PostgreSQL and Prisma ORM for structured data management. Streamlined feature prototyping and code verification by integrating modern AI development workflows (Copilot and Ollama).',
    imageSrc: '/projects/crm.jpg',
    href: '/experience/independent-developer',
    technicalSkills: [
      'Next.js',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'React',
      'Tailwind CSS',
      'AI Development',
      'Vercel'
    ],
    softSkills: [
      'Problem-solving',
      'Communication',
      'Adaptability',
      'Initiative',
      'Time Management',
      'Customer Support'
    ],
    keyResponsibilities: [
      'Designed and deployed a full-stack CRM application from initial planning to Vercel hosting',
      'Managed end-to-end development including database design, API development, and UI implementation',
      'Provided direct helpdesk debugging, user onboarding, and post-launch support',
      'Configured backend database schemas and queries using PostgreSQL and Prisma ORM',
      'Integrated modern AI development workflows (Copilot and Ollama) for feature prototyping',
      'Implemented role-based access control, audit trails, and optimistic UI updates'
    ],
    startDate: '2026-05',
    endDate: 'present',
    lastModified: '2026-12-08'
  },
  {
    id: 'crichq',
    title: 'cricHQ',
    subtitle: 'Full Time Software Developer',
    description:
      'Full-stack developer on a sports management platform. Built React components, refactored legacy code, developed Rails APIs, and collaborated in an Agile team to deliver scalable web applications.',
    imageSrc: '/experience/crichq.png',
    href: '/experience/crichq',
    technicalSkills: ['React', 'TypeScript', 'Ruby on Rails', 'PostgreSQL', 'AWS', 'Agile'],
    softSkills: ['Teamwork', 'Problem-solving', 'Communication', 'Agile Development', 'Collaboration'],
    keyResponsibilities: [
      'Built and updated front-end components and user interfaces in an Agile team',
      'Refactored legacy front-end code into reusable React components for maintainability',
      'Developed functions and API endpoints in Ruby on Rails',
      'Collaborated closely with teammates to share knowledge and adapt to shifting timelines',
      'Improved web app speed and usability through component optimization',
      'Participated in code reviews and Agile ceremonies (standups, retrospectives, planning)'
    ],
    startDate: '2022-02',
    endDate: '2023-12',
    lastModified: '2026-12-08'
  },
  {
    id: 'subway',
    title: 'Subway',
    subtitle: 'Part Time Sandwich Artist',
    description:
      'Delivered customer service in a fast-paced environment, resolving issues, following procedures, and managing multiple tasks during high-pressure shifts.',
    imageSrc: '/experience/subway.png',
    href: '/experience/subway',
    softSkills: [
      'Customer Service',
      'Teamwork',
      'Time Management',
      'Attention to Detail',
      'Food Safety',
      'De-escalation',
      'Procedure Compliance'
    ],
    keyResponsibilities: [
      'Resolved customer issues and de-escalated difficult interactions with a calm approach',
      'Followed set procedures carefully to deliver accurate results under tight time constraints',
      'Organized prep and workstations ahead of busy rushes for team efficiency',
      'Balanced multiple tasks during high-pressure shifts to keep service moving',
      'Maintained food safety standards and workplace cleanliness',
      'Trained new team members on procedures and customer service standards'
    ],
    startDate: '2017-12',
    endDate: '2022-02',
    lastModified: '2026-12-08'
  }
];

/**
 * Retrieve an {@link ExperienceItem} by its {@link ExperienceItem.id}.
 *
 * @param id - The unique identifier of the experience.
 * @returns The matching experience or `undefined` if not found.
 */
export function getExperienceItemById(id: string): ExperienceItem | undefined {
  return EXPERIENCE_ITEMS.find((item) => item.id === id);
}
