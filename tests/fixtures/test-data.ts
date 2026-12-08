/**
 * Test data fixtures - decouples tests from application constants.
 * Allows tests to run against predictable data regardless of app changes.
 */

import type { ExperienceItem } from '@/constants/experience';
import type { ProjectItem } from '@/constants/projects';

/**
 * Minimal project data for testing - matches actual PROJECT_ITEMS
 */
export const TEST_PROJECTS: ProjectItem[] = [
  {
    id: 'crm-platform',
    title: 'CRM Platform',
    subtitle: 'Full-Stack Customer Relationship Management',
    description:
      'A production-ready CRM application built with Next.js 16 (App Router), Prisma ORM, Neon PostgreSQL, and NextAuth v5. Features a dashboard with metrics, contacts management (people & organizations), deals pipeline with Kanban board drag-and-drop, activities tracking, and Pipedrive CSV import with validation and rollback support. Includes role-based access control, soft deletes, audit trails, and optimistic UI updates.',
    imageSrc: '/projects/crm.jpg',
    imageFit: 'cover',
    href: '/projects/crm-platform',
    technologies: [
      'Next.js 16',
      'TypeScript',
      'Prisma',
      'Neon PostgreSQL',
      'NextAuth v5',
      'Tailwind CSS v4',
      'Radix UI',
      'TanStack Table',
      '@dnd-kit',
      'Zod'
    ],
    githubUrl: 'https://github.com/maclenjack/CRM',
    date: '2026-Present',
    keyFeatures: [
      'Dashboard with real-time metrics and analytics',
      'Contacts management for people and organizations',
      'Deals pipeline with Kanban board drag-and-drop',
      'Activities tracking and timeline',
      'Pipedrive CSV import with validation and rollback',
      'Role-based access control (RBAC)',
      'Soft deletes with audit trails',
      'Optimistic UI updates for instant feedback'
    ]
  },
  {
    id: 'jack-maclennan-portfolio',
    title: 'Jack Maclennan Portfolio',
    subtitle: 'Personal Website & Portfolio',
    description:
      'A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features a dark mode toggle, smooth animations, and showcases my experience and projects as a web developer.',
    imageSrc: '/projects/portfolio.jpg',
    imageFit: 'cover',
    href: '/projects/jack-maclennan-portfolio',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React'],
    githubUrl: 'https://github.com/maclenjack/jack-maclennan-portfolio',
    date: '2024-Present',
    keyFeatures: [
      'Modern, responsive UI built with React and Tailwind CSS',
      'Type-safe development with TypeScript throughout',
      'Optimized performance with Next.js App Router',
      'Dark mode with system preference detection',
      'Smooth animations and transitions',
      'Accessible markup following WCAG guidelines',
      'SEO optimized with structured data',
      'Comprehensive test coverage with Vitest and Playwright'
    ]
  }
];

/**
 * Minimal experience data for testing - matches actual EXPERIENCE_ITEMS
 */
export const TEST_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'electoral-commission',
    title: 'Electoral Commission',
    subtitle: 'Casual Processing Officer - Overseas Operations',
    description:
      'Processed overseas voting applications in a high-accountability environment, following strict procedures to ensure accuracy and compliance.',
    imageSrc: '/experience/electoral-commission.jpg',
    href: '/experience/electoral-commission',
    technicalSkills: ['Standard Operating Procedures', 'Data Processing', 'Quality Assurance'],
    softSkills: [
      'Teamwork',
      'Problem-solving',
      'Communication',
      'Attention to Detail',
      'Adaptability',
      'Time Management'
    ],
    startDate: '2026-10',
    endDate: '2026-11',
    keyResponsibilities: [
      'Processed overseas voting applications following strict standard operating procedures',
      'Collaborated with a diverse team to meet tight turnaround goals and maintain accuracy',
      'Investigated and resolved discrepancies by checking details carefully and escalating edge cases',
      'Communicated clearly with team members across different workflow stages to prevent errors',
      'Adapted quickly to shifting priorities and workflow bottlenecks to fill gaps across the team',
      'Handled sensitive information and confidential records responsibly in a high-accountability environment'
    ]
  },
  {
    id: 'independent-developer',
    title: 'Independent Developer & Consultant',
    subtitle: 'Full-Stack Developer & Consultant',
    description:
      'Designed and deployed a full-stack CRM application, managing end-to-end development from initial planning to Vercel hosting.',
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
    startDate: '2026-05',
    endDate: 'present',
    keyResponsibilities: [
      'Designed and deployed a full-stack CRM application from initial planning to Vercel hosting',
      'Managed end-to-end development including database design, API development, and UI implementation',
      'Provided direct helpdesk debugging, user onboarding, and post-launch support',
      'Configured backend database schemas and queries using PostgreSQL and Prisma ORM',
      'Integrated modern AI development workflows (Copilot and Ollama) for feature prototyping',
      'Implemented role-based access control, audit trails, and optimistic UI updates'
    ]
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
    startDate: '2022-02',
    endDate: '2023-12',
    keyResponsibilities: [
      'Built and updated front-end components and user interfaces in an Agile team',
      'Refactored legacy front-end code into reusable React components for maintainability',
      'Developed functions and API endpoints in Ruby on Rails',
      'Collaborated closely with teammates to share knowledge and adapt to shifting timelines',
      'Improved web app speed and usability through component optimization',
      'Participated in code reviews and Agile ceremonies (standups, retrospectives, planning)'
    ]
  },
  {
    id: 'subway',
    title: 'Subway',
    subtitle: 'Part Time Sandwich Artist',
    description:
      'Delivered customer service in a fast-paced environment, resolving issues, following procedures, and managing multiple tasks during high-pressure shifts.',
    imageSrc: '/experience/subway.png',
    href: '/experience/subway',
    technicalSkills: [],
    softSkills: [
      'Customer Service',
      'Teamwork',
      'Time Management',
      'Attention to Detail',
      'Food Safety',
      'De-escalation',
      'Procedure Compliance'
    ],
    startDate: '2017-12',
    endDate: '2022-02',
    keyResponsibilities: [
      'Resolved customer issues and de-escalated difficult interactions with a calm approach',
      'Followed set procedures carefully to deliver accurate results under tight time constraints',
      'Organized prep and workstations ahead of busy rushes for team efficiency',
      'Balanced multiple tasks during high-pressure shifts to keep service moving',
      'Maintained food safety standards and workplace cleanliness',
      'Trained new team members on procedures and customer service standards'
    ]
  }
];

/**
 * Expected text content for assertions - single source of truth
 */
export const EXPECTED_CONTENT = {
  home: {
    hero: {
      name: 'Jack Maclennan',
      subtitle: 'Building modern web experiences with React & TypeScript',
      badge: 'Web Developer',
      ctaPrimary: 'Explore My Work',
      ctaSecondary: 'Learn About Me'
    },
    metrics: {
      heading: 'Quick Stats',
      labels: ['Years of Experience', 'Projects', 'Technologies Mastered', 'Computer Science']
    },
    featuredProject: {
      heading: 'Latest Project',
      viewDetails: 'View Details',
      allProjects: 'All Projects'
    },
    skills: {
      heading: 'Skills & Expertise',
      technical: 'Technical Skills',
      soft: 'Soft Skills',
      technicalSkills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Ruby on Rails'],
      softSkills: ['Teamwork', 'Collaboration', 'Problem-solving', 'Communication']
    },
    navigation: {
      heading: 'Explore Further',
      cards: [
        { title: 'About Me', description: 'Learn more about my background, interests, and passion for programming' },
        { title: 'Experience', description: "Discover my professional journey and roles I've contributed to" },
        { title: 'Projects', description: 'See my work and how I bring ideas to life through code' },
        { title: 'Connect', description: 'Reach out or follow my work' }
      ],
      links: ['GitHub', 'LinkedIn']
    }
  },
  aboutMe: {
    heading: 'About Me',
    name: 'Jack Maclennan',
    imageAlt: 'Portrait of Jack Maclennan'
  },
  experience: {
    heading: 'Experience',
    description: 'Dive into roles and projects with rich context and links to dedicated details.',
    cardData: TEST_EXPERIENCE
  },
  projects: {
    heading: 'Projects',
    description: 'Explore my work and see how I bring ideas to life through code.'
  },
  navBar: {
    logo: 'Jack Maclennan',
    siteLinks: ['Projects', 'Experience', 'About Me', 'Docs'],
    socialLinks: ['GitHub', 'LinkedIn'],
    themeOptions: ['Light', 'Dark', 'System']
  }
} as const;

/**
 * Helper to get first project for "featured" assertions
 */
export const getFirstTestProject = () => TEST_PROJECTS[0];

/**
 * Helper to get first experience for detail page assertions
 */
export const getFirstTestExperience = () => TEST_EXPERIENCE[0];
