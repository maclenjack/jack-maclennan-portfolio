import NavCard from '@/components/NavCard';
import SkillTagList from '@/components/SkillTagList';
import StatCard from '@/components/StatCard';
import { PROJECT_ITEMS } from '@constants/projects';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

const siteUrl = 'https://www.jackmaclennan.dev';

export const metadata: Metadata = {
  title: {
    absolute: 'Jack Maclennan | Software Engineer'
  },
  description:
    'Software engineer specializing in React, TypeScript, and modern web development. Explore my projects and experience.',
  alternates: {
    canonical: '/'
  },
  authors: [{ name: 'Jack Maclennan', url: siteUrl }],
  creator: 'Jack Maclennan',
  publisher: 'Jack Maclennan Portfolio',
  keywords: [
    'software engineer',
    'web developer',
    'React',
    'TypeScript',
    'Next.js',
    'Tailwind CSS',
    'Ruby on Rails',
    'PostgreSQL',
    'Prisma',
    'full-stack developer',
    'portfolio'
  ],
  category: 'technology',
  openGraph: {
    type: 'website',
    locale: 'en_NZ',
    url: siteUrl,
    siteName: 'Jack Maclennan Portfolio',
    title: 'Jack Maclennan | Software Engineer',
    description:
      'Software engineer specializing in React, TypeScript, and modern web development. Explore my projects and experience.'
  },
  robots: {
    index: true,
    follow: true
  }
};

/** Home page located [here](https://www.jackmaclennan.dev/). @source */
export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="mb-16 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <div className="h-1 w-16 rounded-full bg-linear-to-r from-emerald-500 to-emerald-600" />
              <span className="text-sm font-semibold tracking-wider text-emerald-800 uppercase dark:text-emerald-400">
                Web Developer
              </span>
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl dark:text-white">
                Jack Maclennan
              </h1>
              <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                Building modern web experiences with React & TypeScript
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="rounded-lg bg-emerald-700 px-6 py-3 font-medium text-white transition-colors hover:bg-emerald-800 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:outline-none dark:bg-emerald-600 dark:text-white dark:hover:bg-emerald-700"
            >
              Explore My Work
            </Link>
            <Link
              href="/about-me"
              className="rounded-lg bg-slate-200 px-6 py-3 font-medium text-slate-800 transition-colors hover:bg-slate-300 focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:outline-none dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
            >
              Learn About Me
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-linear-to-br from-emerald-500/20 to-emerald-600/20 p-2 backdrop-blur-sm">
            <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-emerald-400/40 to-emerald-600/40 shadow-2xl shadow-emerald-500/20" />
            <Image
              src="/about-me/me.jpg"
              alt="Portrait of Jack Maclennan - Web Developer"
              fill
              sizes="(min-width: 1280px) 544px, (min-width: 1024px) 50vw, 100vw"
              loading="eager"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute inset-0 rounded-2xl bg-linear-to-t from-black/20 to-transparent" />
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="mb-16">
        <h2 className="mb-8 text-2xl font-bold text-slate-800 dark:text-slate-100">Quick Stats</h2>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          <StatCard value="2+" label="Years of Experience" />
          <StatCard value="2" label="Projects" />
          <StatCard value="4+" label="Technologies Mastered" />
          <StatCard value="BSc" label="Computer Science" />
        </div>
      </section>

      {/* Latest Project Preview */}
      <section className="mb-16">
        <h3 className="mb-8 text-2xl font-bold text-slate-800 dark:text-slate-100">Latest Project</h3>
        <div className="rounded-xl bg-slate-100 p-6 dark:bg-slate-700">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
            <div className="lg:w-2/3">
              <h4 className="text-xl font-semibold text-slate-800 dark:text-slate-100">{PROJECT_ITEMS[0].title}</h4>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{PROJECT_ITEMS[0].subtitle}</p>
              <p className="mt-4 text-slate-700 dark:text-slate-300">{PROJECT_ITEMS[0].description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <SkillTagList skills={PROJECT_ITEMS[0].technologies} type="tech" />
              </div>
              <div className="mt-8 flex gap-4">
                <Link
                  href={PROJECT_ITEMS[0].href}
                  className="rounded-lg bg-emerald-700 px-6 py-3 font-medium text-white transition-colors hover:bg-emerald-800 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:outline-none dark:bg-emerald-600 dark:text-white dark:hover:bg-emerald-700"
                >
                  View Details
                </Link>
                <Link
                  href="/projects"
                  className="rounded-lg bg-slate-200 px-6 py-3 font-medium text-slate-800 transition-colors hover:bg-slate-300 focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:outline-none dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
                >
                  All Projects
                </Link>
              </div>
            </div>
            <div className="lg:w-1/3">
              <div className="relative aspect-4/3 overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-600">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Image
                    src={PROJECT_ITEMS[0].imageSrc}
                    alt={`${PROJECT_ITEMS[0].title} - ${PROJECT_ITEMS[0].subtitle}`}
                    fill
                    sizes="(min-width: 1280px) 360px, (min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Overview */}
      <section className="mb-16">
        <h3 className="mb-8 text-2xl font-bold text-slate-800 dark:text-slate-100">Skills & Expertise</h3>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-slate-100 p-6 dark:bg-slate-700">
            <h4 className="mb-4 text-lg font-semibold text-slate-800 dark:text-slate-100">Technical Skills</h4>
            <SkillTagList skills={['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Ruby on Rails']} type="tech" />
          </div>
          <div className="rounded-xl bg-slate-100 p-6 dark:bg-slate-700">
            <h4 className="mb-4 text-lg font-semibold text-slate-800 dark:text-slate-100">Soft Skills</h4>
            <SkillTagList skills={['Teamwork', 'Collaboration', 'Problem-solving', 'Communication']} type="soft" />
          </div>
        </div>
      </section>

      {/* Navigation Prompts */}
      <section className="mb-16">
        <h3 className="mb-8 text-2xl font-bold text-slate-800 dark:text-slate-100">Explore Further</h3>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <NavCard
            href="/about-me"
            title="About Me"
            description="Learn more about my background, interests, and passion for programming"
          />
          <NavCard
            href="/experience"
            title="Experience"
            description="Discover my professional journey and roles I've contributed to"
          />
          <NavCard
            href="/projects"
            title="Projects"
            description="See my work and how I bring ideas to life through code"
          />
          <div className="rounded-xl bg-slate-100 p-6 dark:bg-slate-700">
            <h4 className="mb-2 text-lg font-semibold text-slate-800 dark:text-slate-100">Connect</h4>
            <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">Reach out or follow my work</p>
            <div className="flex gap-4">
              <a
                href="https://github.com/maclenjack"
                className="text-slate-700 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/jack-maclennan"
                className="text-slate-700 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="mb-16" aria-labelledby="about-summary">
        <h2 id="about-summary" className="mb-6 text-2xl font-bold text-slate-800 dark:text-slate-100">
          About This Portfolio
        </h2>
        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            This portfolio is built with <strong>Next.js 16</strong> using the App Router, <strong>React 19</strong>,
            <strong>TypeScript</strong>, and <strong>Tailwind CSS v4</strong>. It showcases my projects, experience, and
            skills as a web developer.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            The site features a dark mode toggle, responsive design, smooth animations, and follows accessibility best
            practices. It&apos;s deployed on Vercel with automatic deployments from GitHub.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            The codebase is open source and available on{' '}
            <a
              href="https://github.com/maclenjack/jack-maclennan-portfolio"
              className="text-emerald-800 underline hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="mb-16" aria-labelledby="tech-stack">
        <h2 id="tech-stack" className="mb-6 text-2xl font-bold text-slate-800 dark:text-slate-100">
          Tech Stack
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-slate-100 p-6 dark:bg-slate-700">
            <h3 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-100">Framework</h3>
            <p className="text-slate-600 dark:text-slate-300">Next.js 16 (App Router)</p>
          </div>
          <div className="rounded-xl bg-slate-100 p-6 dark:bg-slate-700">
            <h3 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-100">Language</h3>
            <p className="text-slate-600 dark:text-slate-300">TypeScript</p>
          </div>
          <div className="rounded-xl bg-slate-100 p-6 dark:bg-slate-700">
            <h3 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-100">Styling</h3>
            <p className="text-slate-600 dark:text-slate-300">Tailwind CSS v4</p>
          </div>
          <div className="rounded-xl bg-slate-100 p-6 dark:bg-slate-700">
            <h3 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-100">Testing</h3>
            <p className="text-slate-600 dark:text-slate-300">Vitest + Playwright</p>
          </div>
        </div>
      </section>
    </div>
  );
}
