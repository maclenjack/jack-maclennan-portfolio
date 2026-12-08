import { EXPERIENCE_ITEMS } from '@/constants/experience';
import { PROJECT_ITEMS } from '@/constants/projects';
import { MetadataRoute } from 'next';

const siteUrl = 'https://www.jackmaclennan.dev';

function parseIsoDate(dateString?: string): Date | undefined {
  if (!dateString) return undefined;
  const date = new Date(`${dateString}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function latestModifiedDate(dateStrings: (string | undefined)[]): Date | undefined {
  return dateStrings
    .map(parseIsoDate)
    .filter((date): date is Date => date !== undefined)
    .sort((a, b) => b.getTime() - a.getTime())[0];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const projectsLastModified = latestModifiedDate(PROJECT_ITEMS.map((project) => project.lastModified));
  const experienceLastModified = latestModifiedDate(EXPERIENCE_ITEMS.map((experience) => experience.lastModified));
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      changeFrequency: 'weekly',
      priority: 1
    },
    {
      url: `${siteUrl}/about-me`,
      changeFrequency: 'monthly',
      priority: 0.8
    },
    {
      url: `${siteUrl}/projects`,
      ...(projectsLastModified ? { lastModified: projectsLastModified } : {}),
      changeFrequency: 'weekly',
      priority: 0.9
    },
    {
      url: `${siteUrl}/experience`,
      ...(experienceLastModified ? { lastModified: experienceLastModified } : {}),
      changeFrequency: 'monthly',
      priority: 0.8
    }
  ];

  const projectRoutes: MetadataRoute.Sitemap = PROJECT_ITEMS.map((project) => {
    const lastModified = parseIsoDate(project.lastModified);
    return {
      url: `${siteUrl}/projects/${project.id}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: 'monthly',
      priority: 0.7
    };
  });

  const experienceRoutes: MetadataRoute.Sitemap = EXPERIENCE_ITEMS.map((experience) => {
    const lastModified = parseIsoDate(experience.lastModified);
    return {
      url: `${siteUrl}/experience/${experience.id}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: 'monthly',
      priority: 0.7
    };
  });

  return [...staticRoutes, ...projectRoutes, ...experienceRoutes];
}
