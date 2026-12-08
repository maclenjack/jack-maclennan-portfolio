import SkillTagList from '@/components/SkillTagList';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema } from '@/lib/structured-data';
import { EXPERIENCE_ITEMS, getExperienceItemById } from '@constants/experience';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const siteUrl = 'https://www.jackmaclennan.dev';

/**
 * Format date string from YYYY-MM to MMM YYYY
 */
function formatDate(dateString: string): string {
  if (dateString === 'present') return 'Present';
  const match = dateString.match(/(\d{4})-(\d{2})/);
  if (match) {
    const date = new Date(`${match[1]}-${match[2]}-01`);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  }
  return dateString;
}

/**
 * Parameters for the experience page route.
 * @property id - The unique identifier for the experience item.
 */
interface ExperiencePageParams {
  id: string;
}

/**
 * Props for the experience page component.
 * @property params - Route parameters.
 */
interface ExperiencePageProps {
  params: Promise<ExperiencePageParams> | ExperiencePageParams;
}

/**
 * Generates static parameters for all experience items.
 * @returns Array of params objects.
 * @source
 */
export async function generateStaticParams() {
  return EXPERIENCE_ITEMS.map((item) => ({ id: item.id }));
}

/**
 * Generates metadata for a specific experience page.
 * @param params - Route parameters.
 * @returns Metadata object for Next.js.
 * @source
 */
export async function generateMetadata({ params }: ExperiencePageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const item = getExperienceItemById(resolvedParams.id);

  if (!item) {
    return {
      title: 'Experience not found',
      description: 'No experience item could be found for this id.'
    };
  }

  const pagePath = `${siteUrl}/experience/${item.id}`;
  return {
    title: `${item.subtitle} at ${item.title}`,
    description: item.description.length > 160 ? item.description.substring(0, 157) + '...' : item.description,
    alternates: {
      canonical: pagePath
    },
    authors: [{ name: 'Jack Maclennan', url: siteUrl }],
    creator: 'Jack Maclennan',
    publisher: 'Jack Maclennan Portfolio',
    keywords: [...(item.technicalSkills || []), ...(item.softSkills || []), 'experience', 'career', 'web developer'],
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
 * Default export for the experience detail page.
 * @param params - Route parameters.
 * @returns The rendered page component.
 * @source
 */
export default async function ExperienceIdPage({ params }: ExperiencePageProps) {
  const resolvedParams = await params;
  const item = getExperienceItemById(resolvedParams.id);
  if (!item) {
    notFound();
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: siteUrl },
    { name: 'Experience', url: `${siteUrl}/experience` },
    { name: item.title, url: `${siteUrl}/experience/${item.id}` }
  ]);

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-8">
            {/* Header */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="h-1 w-16 rounded-full bg-linear-to-r from-emerald-500 to-emerald-600" />
                <div className="text-sm font-semibold tracking-wider text-emerald-800 uppercase dark:text-emerald-400">
                  Experience
                </div>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl dark:text-white">
                  {item.title}
                </h1>
                <p className="text-xl font-medium text-slate-600 dark:text-slate-300">{item.subtitle}</p>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span>
                    {formatDate(item.startDate)} - {item.endDate === 'present' ? 'Present' : formatDate(item.endDate)}
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div
              className="prose prose-slate dark:prose-invert max-w-none"
              role="article"
              aria-label="experience description"
            >
              <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">{item.description}</p>
            </div>

            {/* Key Responsibilities */}
            {item.keyResponsibilities && item.keyResponsibilities.length > 0 && (
              <section className="mt-8" aria-labelledby="key-responsibilities">
                <h2 id="key-responsibilities" className="mb-4 text-xl font-semibold text-slate-800 dark:text-slate-100">
                  Key Responsibilities
                </h2>
                <ul className="space-y-3 text-slate-700 dark:text-slate-300">
                  {item.keyResponsibilities.map((responsibility, index) => (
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
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Skills */}
            <div className="flex flex-col gap-6">
              {item.technicalSkills && item.technicalSkills.length > 0 && (
                <div className="flex flex-col gap-3">
                  <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Technical Skills</h2>
                  <SkillTagList skills={item.technicalSkills} type="tech" />
                </div>
              )}
              {item.softSkills && item.softSkills.length > 0 && (
                <div className="flex flex-col gap-3">
                  <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Soft Skills</h2>
                  <SkillTagList skills={item.softSkills} type="soft" />
                </div>
              )}
            </div>

            {/* Back link */}
            <div className="flex items-center gap-4 pt-4">
              <Link
                href="/experience"
                className="group inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-emerald-600 to-emerald-700 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-emerald-500/20 transition-all hover:from-emerald-700 hover:to-emerald-800 hover:shadow-xl hover:shadow-emerald-500/30 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:outline-none"
                aria-label={`Back to experience list from ${item.title}`}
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
                Back to Experience
              </Link>
            </div>
          </div>

          {/* Image */}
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
