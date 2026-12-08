import { Metadata } from 'next';
import Link from 'next/link';

const siteUrl = 'https://www.jackmaclennan.dev';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist.',
  alternates: {
    canonical: null
  },
  authors: [{ name: 'Jack Maclennan', url: siteUrl }],
  creator: 'Jack Maclennan',
  publisher: 'Jack Maclennan Portfolio'
};

/**
 * 404 Not Found page component.
 * @returns The rendered 404 page.
 * @source
 */
export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 text-center sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-center gap-4">
          <div className="h-1 w-16 rounded-full bg-linear-to-r from-emerald-500 to-emerald-600" />
        </div>
        <div className="space-y-4">
          <h1 className="text-6xl font-bold tracking-tight text-slate-900 dark:text-white">404</h1>
          <h2 className="text-2xl font-semibold text-slate-700 dark:text-slate-300">Page Not Found</h2>
          <p className="mx-auto max-w-md text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-lg bg-emerald-700 px-6 py-3 font-medium text-white transition-colors hover:bg-emerald-800 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:outline-none dark:bg-emerald-600 dark:text-white dark:hover:bg-emerald-700"
          >
            Go Home
          </Link>
          <Link
            href="/projects"
            className="rounded-lg bg-slate-200 px-6 py-3 font-medium text-slate-800 transition-colors hover:bg-slate-300 focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:outline-none dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
          >
            Browse Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
