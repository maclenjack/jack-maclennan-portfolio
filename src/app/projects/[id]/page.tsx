import SkillTagList from '@/components/SkillTagList';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateProjectSchema } from '@/lib/structured-data';
import { PROJECT_ITEMS } from '@constants/projects';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const siteUrl = 'https://www.jackmaclennan.dev';

/**
 * Route parameters for a project detail page.
 * @property id - The unique identifier of the project.
 */
interface ProjectPageParams {
  id: string;
}

/**
 * Props for the project detail page component.
 * @property params - Route parameters.
 */
interface ProjectPageProps {
  params: Promise<ProjectPageParams> | ProjectPageParams;
}

/**
 * Retrieve a project item by its ID.
 * @param id - The project ID.
 * @returns The matching project or undefined.
 * @source
 */
function getProjectItem(id: string) {
  return PROJECT_ITEMS.find((item) => item.id === id);
}

/**
 * Generate static parameters for all project pages.
 * @returns Array of params objects.
 * @source
 */
export async function generateStaticParams() {
  return PROJECT_ITEMS.map((item) => ({ id: item.id }));
}

/**
 * Generate metadata for a project detail page.
 * @param params - Route parameters.
 * @returns Metadata for Next.js.
 * @source
 */
export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const item = getProjectItem(resolvedParams.id);

  if (!item) {
    return {
      title: 'Project not found',
      description: 'No project could be found for this id.'
    };
  }

  const pagePath = `${siteUrl}/projects/${item.id}`;
  return {
    title: item.title,
    description: item.description.length > 160 ? item.description.substring(0, 157) + '...' : item.description,
    alternates: {
      canonical: pagePath
    },
    authors: [{ name: 'Jack Maclennan', url: siteUrl }],
    creator: 'Jack Maclennan',
    publisher: 'Jack Maclennan Portfolio',
    keywords: [...item.technologies, 'project', 'portfolio', 'web development'],
    category: 'technology',
    openGraph: {
      type: 'website',
      locale: 'en_NZ',
      url: pagePath,
      siteName: 'Jack Maclennan Portfolio',
      title: `${item.title} | Jack Maclennan Portfolio`,
      description: item.description.length > 160 ? item.description.substring(0, 157) + '...' : item.description
    },
    robots: {
      index: true,
      follow: true
    }
  };
}

/**
 * Project detail page component.
 * @param params - Route parameters.
 * @returns The rendered page.
 * @source
 */
export default async function ProjectIdPage({ params }: ProjectPageProps) {
  const resolvedParams = await params;
  const item = getProjectItem(resolvedParams.id);
  if (!item) {
    notFound();
  }

  const projectSchema = generateProjectSchema(item);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: siteUrl },
    { name: 'Projects', url: `${siteUrl}/projects` },
    { name: item.title, url: `${siteUrl}/projects/${item.id}` }
  ]);

  return (
    <>
      <StructuredData data={projectSchema} />
      <StructuredData data={breadcrumbSchema} />
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="h-1 w-16 rounded-full bg-linear-to-r from-emerald-700 to-emerald-800" />
                <div className="text-sm font-semibold tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
                  Project
                </div>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl dark:text-white">
                  {item.title}
                </h1>
                <p className="text-xl font-medium text-slate-600 dark:text-slate-300">{item.subtitle}</p>
              </div>
            </div>
            <div
              className="prose prose-slate dark:prose-invert max-w-none"
              role="article"
              aria-label="project description"
            >
              <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">{item.description}</p>
            </div>

            {/* Key Features */}
            <section className="mt-8" aria-labelledby="key-features">
              <h2 id="key-features" className="mb-4 text-xl font-semibold text-slate-800 dark:text-slate-100">
                Key Features
              </h2>
              <ul className="space-y-3 text-slate-700 dark:text-slate-300">
                {item.keyFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Technologies */}
            <div className="flex flex-col gap-3">
              <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Technologies Used</h2>
              <SkillTagList skills={item.technologies} type="tech" />
            </div>

            {/* Date */}
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>{item.date}</span>
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href={item.githubUrl}
                className="group inline-flex items-center gap-2 rounded-lg bg-slate-800 px-6 py-3 text-sm font-medium text-white shadow-lg transition-all hover:bg-slate-900 hover:shadow-xl focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:outline-none dark:bg-slate-700 dark:hover:bg-slate-600"
                aria-label={`View ${item.title} on GitHub`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                  />
                </svg>
                GitHub
              </Link>
              {item.demoUrl && (
                <Link
                  href={item.demoUrl}
                  className="group inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-800 hover:shadow-xl hover:shadow-emerald-500/30 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:outline-none"
                  aria-label={`View live demo of ${item.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                  Live Demo
                </Link>
              )}
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-slate-200 px-6 py-3 text-sm font-medium text-slate-800 transition-all hover:bg-slate-300 focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:outline-none dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
                aria-label={`Back to projects list from ${item.title}`}
              >
                <svg
                  className="h-4 w-4 transition-transform group-hover:-translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Projects
              </Link>
            </div>
          </div>

          {/* Project Image */}
          <div className="relative">
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-linear-to-br from-emerald-500/20 to-emerald-600/20 p-2 backdrop-blur-sm">
              <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-emerald-400/40 to-emerald-600/40 shadow-2xl shadow-emerald-500/20" />
              <Image
                src={item.imageSrc}
                alt={`${item.title} - ${item.subtitle}`}
                fill
                sizes="(min-width: 1280px) 544px, (min-width: 1024px) 50vw, 100vw"
                loading="eager"
                className="object-contain p-4 transition-transform duration-500 hover:scale-105"
                style={{ objectFit: 'contain' }}
              />
              <div className="absolute inset-0 rounded-2xl bg-linear-to-t from-black/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
