/**
 * Structured Data (JSON-LD) utilities for SEO
 * Following Schema.org vocabulary for rich snippets
 */

const siteUrl = 'https://www.jackmaclennan.dev';
const siteName = 'Jack Maclennan Portfolio';

/**
 * Generate WebSite schema for homepage
 */
export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: siteUrl,
    publisher: {
      '@id': `${siteUrl}#person`
    }
  };
}

/**
 * Generate Person schema for About Me page
 */
export function generatePersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}#person`,
    name: 'Jack Maclennan',
    url: siteUrl,
    image: `${siteUrl}/about-me/me.jpg`,
    sameAs: ['https://github.com/maclenjack', 'https://linkedin.com/in/jackmaclennan'],
    jobTitle: 'Software Engineer',
    knowsAbout: [
      'React',
      'TypeScript',
      'Next.js',
      'Tailwind CSS',
      'Ruby on Rails',
      'PostgreSQL',
      'Prisma',
      'AWS',
      'Full-Stack Development'
    ],
    description:
      'Software engineer specializing in React, TypeScript, and modern web development. Building production-ready applications with Next.js, Prisma, and PostgreSQL.',
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Victoria University of Wellington',
      url: 'https://www.wgtn.ac.nz/'
    }
  };
}

/**
 * Generate SoftwareSourceCode schema for project detail pages
 */
export function generateProjectSchema(project: {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  lastModified?: string;
}) {
  const pageUrl = `${siteUrl}/projects/${project.id}`;
  const imageUrl = project.imageSrc.startsWith('http') ? project.imageSrc : `${siteUrl}${project.imageSrc}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    '@id': `${pageUrl}#project`,
    name: project.title,
    description: project.description,
    image: imageUrl,
    url: project.demoUrl || pageUrl,
    codeRepository: project.githubUrl,
    ...(project.lastModified ? { dateModified: project.lastModified } : {}),
    creator: {
      '@id': `${siteUrl}#person`
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl
    },
    keywords: project.technologies.join(', '),
    about: project.technologies.map((tech) => ({
      '@type': 'Thing',
      name: tech
    }))
  };
}

/**
 * Generate BreadcrumbList schema
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
}
