import CardList from '@/components/card-list/CardList';
import SectionHeader from '@/components/SectionHeader';
import { EXPERIENCE_ITEMS } from '@constants/experience';
import { Metadata } from 'next';

const siteUrl = 'https://www.jackmaclennan.dev';

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Explore my professional experience as a web developer at cricHQ, Electoral Commission, and more.',
  alternates: {
    canonical: '/experience'
  },
  authors: [{ name: 'Jack Maclennan', url: siteUrl }],
  creator: 'Jack Maclennan',
  publisher: 'Jack Maclennan Portfolio',
  keywords: [
    'experience',
    'career',
    'web developer',
    'software engineer',
    'cricHQ',
    'Electoral Commission',
    'React',
    'TypeScript',
    'Ruby on Rails',
    'full-stack'
  ],
  category: 'technology',
  openGraph: {
    type: 'website',
    locale: 'en_NZ',
    url: `${siteUrl}/experience`,
    siteName: 'Jack Maclennan Portfolio',
    title: 'Experience | Jack Maclennan Portfolio',
    description: 'Explore my professional experience as a web developer at cricHQ, Electoral Commission, and more.'
  },
  robots: {
    index: true,
    follow: true
  }
};

/**
 * The Experience page component.
 *
 * @returns The rendered page.
 * @source
 */
export default function Experience() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        title="Experience"
        description="Dive into roles and projects with rich context and links to dedicated details."
      >
        <CardList items={EXPERIENCE_ITEMS} />
      </SectionHeader>

      {/* Additional context about experience */}
      <section className="mt-16" aria-labelledby="experience-summary">
        <h2 id="experience-summary" className="mb-6 text-2xl font-bold text-slate-800 dark:text-slate-100">
          Career Summary
        </h2>
        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            My professional journey spans from full-stack development at a sports technology startup to public sector
            operations at the Electoral Commission. Each role has contributed to my growth as a developer and problem
            solver.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            At <strong>cricHQ</strong>, I worked as a full-stack developer building and maintaining a sports management
            platform used by cricket organizations worldwide. I developed React components, refactored legacy codebases,
            built Rails APIs, and collaborated in an Agile team environment.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            At the <strong>Electoral Commission</strong>, I served as a Casual Processing Officer for overseas voting
            operations, ensuring accuracy and compliance in a high-accountability environment with strict procedures and
            tight deadlines.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            More recently, I&apos;ve worked as an <strong>independent developer</strong> building a production-ready CRM
            platform with Next.js 16, Prisma, Neon PostgreSQL, and NextAuth v5, featuring role-based access control,
            audit trails, and optimistic UI updates.
          </p>
        </div>
      </section>

      <section className="mt-16" aria-labelledby="skills-highlight">
        <h2 id="skills-highlight" className="mb-6 text-2xl font-bold text-slate-800 dark:text-slate-100">
          Key Technical Skills
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl bg-slate-100 p-6 dark:bg-slate-700">
            <h3 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-100">Frontend</h3>
            <p className="text-slate-600 dark:text-slate-300">
              React, TypeScript, Next.js, Tailwind CSS, Radix UI, TanStack Table, @dnd-kit
            </p>
          </div>
          <div className="rounded-xl bg-slate-100 p-6 dark:bg-slate-700">
            <h3 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-100">Backend</h3>
            <p className="text-slate-600 dark:text-slate-300">
              Ruby on Rails, PostgreSQL, Prisma ORM, NextAuth v5, REST APIs, GraphQL
            </p>
          </div>
          <div className="rounded-xl bg-slate-100 p-6 dark:bg-slate-700">
            <h3 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-100">DevOps & Tools</h3>
            <p className="text-slate-600 dark:text-slate-300">
              AWS, Vercel, Neon, Git, GitHub Actions, Zod, Vitest, Playwright
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
