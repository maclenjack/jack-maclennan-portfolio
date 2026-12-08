import CardList from '@/components/card-list/CardList';
import SectionHeader from '@/components/SectionHeader';
import { PROJECT_ITEMS } from '@constants/projects';
import { Metadata } from 'next';

const siteUrl = 'https://www.jackmaclennan.dev';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Explore my web development projects built with React, TypeScript, Next.js, and modern technologies.',
  alternates: {
    canonical: '/projects'
  },
  authors: [{ name: 'Jack Maclennan', url: siteUrl }],
  creator: 'Jack Maclennan',
  publisher: 'Jack Maclennan Portfolio',
  keywords: [
    'projects',
    'portfolio',
    'web development',
    'React',
    'TypeScript',
    'Next.js',
    'full-stack',
    'software engineer'
  ],
  category: 'technology',
  openGraph: {
    type: 'website',
    locale: 'en_NZ',
    url: `${siteUrl}/projects`,
    siteName: 'Jack Maclennan Portfolio',
    title: 'Projects | Jack Maclennan Portfolio',
    description: 'Explore my web development projects built with React, TypeScript, Next.js, and modern technologies.'
  },
  robots: {
    index: true,
    follow: true
  }
};

/**
 * The Projects page component.
 *
 * @returns The rendered page.
 * @source
 */
export default function Projects() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader title="Projects" description="Explore my work and see how I bring ideas to life through code.">
        <CardList items={PROJECT_ITEMS} />
      </SectionHeader>

      {/* Additional context about projects */}
      <section className="mt-16" aria-labelledby="project-approach">
        <h2 id="project-approach" className="mb-6 text-2xl font-bold text-slate-800 dark:text-slate-100">
          My Development Approach
        </h2>
        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            Each project in my portfolio represents a unique challenge and learning opportunity. I focus on building
            maintainable, scalable applications using modern best practices including TypeScript for type safety,
            component-driven architecture, and comprehensive testing strategies.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            My tech stack centers around the React ecosystem with Next.js for full-stack applications, Tailwind CSS for
            styling, and Prisma with PostgreSQL for data persistence. I also have experience with Ruby on Rails for API
            development and various cloud platforms for deployment.
          </p>
        </div>
      </section>

      <section className="mt-16" aria-labelledby="project-categories">
        <h2 id="project-categories" className="mb-6 text-2xl font-bold text-slate-800 dark:text-slate-100">
          Project Categories
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-slate-100 p-6 dark:bg-slate-700">
            <h3 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-100">Full-Stack Applications</h3>
            <p className="text-slate-600 dark:text-slate-300">
              Complete applications with frontend, backend, database, and authentication. Built with Next.js, Prisma,
              and modern deployment practices.
            </p>
          </div>
          <div className="rounded-xl bg-slate-100 p-6 dark:bg-slate-700">
            <h3 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-100">
              Portfolio & Personal Sites
            </h3>
            <p className="text-slate-600 dark:text-slate-300">
              Showcase websites demonstrating design sensibility, performance optimization, and modern frontend
              architecture.
            </p>
          </div>
          <div className="rounded-xl bg-slate-100 p-6 dark:bg-slate-700">
            <h3 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-100">Open Source Contributions</h3>
            <p className="text-slate-600 dark:text-slate-300">
              Community-driven projects and libraries shared publicly on GitHub with documentation and tests.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
