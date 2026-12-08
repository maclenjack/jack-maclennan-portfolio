import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

const siteUrl = 'https://www.jackmaclennan.dev';

export const metadata: Metadata = {
  title: 'About Me',
  description:
    'Jack Maclennan in Wellington, NZ. Full-stack developer with experience across operations, customer service, and problem-solving, open to software engineering and broader opportunities.',
  alternates: {
    canonical: '/about-me'
  },
  authors: [{ name: 'Jack Maclennan', url: siteUrl }],
  creator: 'Jack Maclennan',
  publisher: 'Jack Maclennan Portfolio',
  keywords: [
    'Jack Maclennan',
    'software engineer',
    'web developer',
    'full-stack developer',
    'operations',
    'problem solving',
    'React',
    'TypeScript',
    'Next.js',
    'Ruby on Rails',
    'Tailwind CSS',
    'Wellington',
    'New Zealand',
    'About Me',
    'portfolio'
  ],
  category: 'technology',
  openGraph: {
    type: 'profile',
    locale: 'en_NZ',
    url: `${siteUrl}/about-me`,
    siteName: 'Jack Maclennan Portfolio',
    title: 'About Me | Jack Maclennan Portfolio',
    description:
      'Jack Maclennan in Wellington, NZ. Full-stack developer with experience across operations, customer service, and problem-solving, open to software engineering and broader opportunities.'
  },
  robots: {
    index: true,
    follow: true
  }
};

/**
 * The About Me page component.
 *
 * @returns The rendered page.
 * @source
 */
export default function AboutMe() {
  return (
    <>
      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-8">
            {/* Hero / Introduction */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="h-1 w-16 rounded-full bg-linear-to-r from-emerald-500 to-emerald-600" />
                <span className="text-sm font-semibold tracking-wider text-emerald-800 uppercase dark:text-emerald-400">
                  About Me
                </span>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl dark:text-white">
                  Jack Maclennan
                </h1>
                <p className="text-xl font-medium text-slate-600 dark:text-slate-300">
                  Full-stack Developer and Problem Solver · Wellington, New Zealand
                </p>
              </div>
            </div>

            {/* Opening Narrative */}
            <div className="space-y-4 border-l-4 border-emerald-500 pl-6 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              <p className="font-medium">
                Software development is my main technical strength, though I&apos;m broadly drawn to messy problems,
                clear workflows, and work where accuracy and follow-through matter. I&apos;m open to software roles as
                well as other opportunities where that mix fits.
              </p>
              <p>
                My path hasn&apos;t been linear. I&apos;ve worked lunch rushes at Subway, processed overseas votes with
                the Electoral Commission, built full-stack features at cricHQ, and put together a CRM web app from the
                ground up. Having spent time across fast-paced service, operations, and engineering makes it easier to
                adapt to different environments and see how pieces connect.
              </p>
              <p>
                I hold a BSc in Computer Science from Victoria University of Wellington (2021), after starting out in
                Engineering. When I&apos;m building software, I work mostly across React, TypeScript, and Next.js on the
                front end with Ruby on Rails, PostgreSQL, and Prisma on the back end. That work is backed by automated
                tests, CI checks, and clean deployments.
              </p>
            </div>

            {/* How I Work */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">How I Work</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <article className="group rounded-xl border border-emerald-200 bg-emerald-50 p-6 transition-all duration-300 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-500/10 dark:border-emerald-800 dark:bg-emerald-900/20">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                      <svg
                        className="h-5 w-5 text-emerald-600 dark:text-emerald-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-emerald-800 dark:text-emerald-300">
                      Grounded in Real Use
                    </h3>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    Whether I&apos;m writing code or handling day-to-day tasks, I pay attention to how people actually
                    work and where friction slows things down.
                  </p>
                </article>

                <article className="group rounded-xl border border-blue-200 bg-blue-50 p-6 transition-all duration-300 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/10 dark:border-blue-800 dark:bg-blue-900/20">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                      <svg
                        className="h-5 w-5 text-blue-600 dark:text-blue-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-300">Root-Cause Focus</h3>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    I like tracing issues down to why they happen, technical or operational, and putting practical fixes
                    in place that stick.
                  </p>
                </article>

                <article className="group rounded-xl border border-amber-200 bg-amber-50 p-6 transition-all duration-300 hover:border-amber-400 hover:shadow-lg hover:shadow-amber-500/10 dark:border-amber-800 dark:bg-amber-900/20">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
                      <svg
                        className="h-5 w-5 text-amber-600 dark:text-amber-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-amber-800 dark:text-amber-300">Steady Tinkering</h3>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    I pick up new tools and systems by trying them out in practice, recently including Next.js 16,
                    NextAuth v5, Prisma, and AI-assisted workflows.
                  </p>
                </article>

                <article className="group rounded-xl border border-purple-200 bg-purple-50 p-6 transition-all duration-300 hover:border-purple-400 hover:shadow-lg hover:shadow-purple-500/10 dark:border-purple-800 dark:bg-purple-900/20">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30">
                      <svg
                        className="h-5 w-5 text-purple-600 dark:text-purple-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-purple-800 dark:text-purple-300">Easy to Work With</h3>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    Clear communication, shared notes, and adapting to the team around me, whether that is a software
                    squad or an operational team.
                  </p>
                </article>
              </div>
            </div>

            {/* Outside of Code */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Outside of Code</h2>
              <div className="prose prose-slate dark:prose-invert max-w-none">
                <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                  Away from the keyboard, I&apos;m usually walking around Newlands or catching a movie at the cinema.
                  I&apos;ve logged <strong>200+ films on Letterboxd</strong> since 2024 across plenty of moods and eras,
                  including <em>Dune: Part Two</em>, <em>Everything Everywhere All at Once</em>, <em>Digger</em>,{' '}
                  <em>Flow</em>, and <em>Hamnet</em>.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                  Working on electoral operations reinforced a simple habit: stay accurate, help people out, and do the
                  job properly. That applies whether I&apos;m debugging a feature, walking a hill track, or putting
                  together a side project.
                </p>
              </div>
            </div>

            {/* Education */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Education</h2>
              <article className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/50">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
                      Victoria University of Wellington
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">Bachelor of Science in Computer Science</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-500">
                      Coursework: Algorithms and Data Structures, Software Engineering, Database Systems, Systems and
                      Networking, Security and Cryptography, Computer Graphics, Engineering Mathematics
                    </p>
                  </div>
                  <p className="text-sm font-medium whitespace-nowrap text-emerald-700 dark:text-emerald-300">
                    2019 to 2021
                  </p>
                </div>
                <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
                  Started in a <strong>Bachelor of Engineering (Hons)</strong> (2019 to 2020) before moving into BSc
                  Computer Science, giving me both early engineering coursework and a stronger computer science focus.
                </p>
              </article>
            </div>

            {/* Technical Stack - Organized by Category */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Technical Stack</h2>
              <div className="space-y-4">
                {[
                  {
                    category: 'Front-end',
                    items: [
                      'React 19',
                      'Next.js 16 (App Router)',
                      'TypeScript',
                      'Tailwind CSS v4',
                      'Radix UI',
                      'TanStack Table',
                      '@dnd-kit'
                    ],
                    colorClass: 'bg-emerald-500'
                  },
                  {
                    category: 'Back-end',
                    items: [
                      'Ruby on Rails',
                      'Node.js',
                      'Next.js API Routes',
                      'PostgreSQL (Neon)',
                      'Prisma ORM',
                      'NextAuth v5'
                    ],
                    colorClass: 'bg-blue-500'
                  },
                  {
                    category: 'Testing and Quality',
                    items: ['Playwright (E2E)', 'Vitest (Unit)', 'TypeScript (Strict)', 'ESLint', 'TypeDoc'],
                    colorClass: 'bg-amber-500'
                  },
                  {
                    category: 'DevOps and Tools',
                    items: [
                      'Git and GitHub',
                      'GitHub Actions',
                      'Vercel',
                      'Docker',
                      'VS Code',
                      'JetBrains IDEs',
                      'pnpm'
                    ],
                    colorClass: 'bg-purple-500'
                  }
                ].map(({ category, items, colorClass }) => (
                  <article
                    key={category}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/50"
                  >
                    <h3 className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100">
                      <span className={`h-2 w-2 rounded-full ${colorClass}`} aria-hidden="true" />
                      {category}
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-300"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            {/* Quick Links to Deep-Dive Pages */}
            <div className="space-y-4 border-t border-slate-200 pt-4 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Explore More</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Link
                  href="/experience"
                  className="group flex items-center gap-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5 transition-all duration-300 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-500/10 dark:border-emerald-800 dark:bg-emerald-900/20"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 transition-transform group-hover:scale-110 dark:bg-emerald-900/30">
                    <svg
                      className="h-6 w-6 text-emerald-600 dark:text-emerald-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-emerald-800 group-hover:text-emerald-700 dark:text-emerald-300 dark:group-hover:text-emerald-200">
                      Experience
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      cricHQ, Electoral Commission, and independent work
                    </p>
                  </div>
                </Link>

                <Link
                  href="/projects"
                  className="group flex items-center gap-4 rounded-xl border border-blue-200 bg-blue-50 p-5 transition-all duration-300 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/10 dark:border-blue-800 dark:bg-blue-900/20"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 transition-transform group-hover:scale-110 dark:bg-blue-900/30">
                    <svg
                      className="h-6 w-6 text-blue-600 dark:text-blue-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-blue-800 group-hover:text-blue-700 dark:text-blue-300 dark:group-hover:text-blue-200">
                      Projects
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      CRM app, portfolio, and full-stack builds
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Portrait / Sidebar */}
          <div className="relative lg:sticky lg:top-24">
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-linear-to-br from-emerald-500/20 to-emerald-600/20 p-2 backdrop-blur-sm">
              <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-emerald-400/40 to-emerald-600/40 shadow-2xl shadow-emerald-500/20" />
              <Image
                src="/about-me/me.jpg"
                alt="Portrait of Jack Maclennan"
                fill
                sizes="(min-width: 1280px) 544px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
                preload
              />
              <div className="absolute inset-0 rounded-2xl bg-linear-to-t from-black/20 to-transparent" />
            </div>

            {/* Contact / Social Links */}
            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/50">
              <h3 className="mb-4 font-semibold text-slate-800 dark:text-slate-100">Get in Touch</h3>
              <div className="space-y-3">
                <a
                  href="mailto:jack@jackmaclennan.dev"
                  className="flex items-center gap-3 text-slate-700 transition-colors hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>jack@jackmaclennan.dev</span>
                </a>
                <a
                  href="https://github.com/maclenjack"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-700 transition-colors hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                  <span>github.com/maclenjack</span>
                </a>
                <a
                  href="https://linkedin.com/in/jackmaclennan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-700 transition-colors hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span>linkedin.com/in/jackmaclennan</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
