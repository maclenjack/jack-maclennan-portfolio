import Page from '@components/page/Page';
import ThemeProvider from '@providers/ThemeProvider';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Inter } from 'next/font/google';
import React from 'react';
import './globals.css';

// import Font Awesome CSS
import StructuredData from '@/components/StructuredData';
import { generatePersonSchema, generateWebSiteSchema } from '@/lib/structured-data';
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { Metadata } from 'next';

config.autoAddCss = false;

const inter = Inter({ subsets: ['latin'] });

const siteUrl = 'https://www.jackmaclennan.dev';

export const metadata: Metadata = {
  title: {
    template: '%s | Jack Maclennan Portfolio',
    default: 'Jack Maclennan Portfolio'
  },
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/'
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
    ],
    apple: '/apple-touch-icon.png',
    shortcut: '/favicon-16x16.png'
  },
  openGraph: {
    type: 'website',
    locale: 'en_NZ',
    url: siteUrl,
    siteName: 'Jack Maclennan Portfolio',
    title: 'Jack Maclennan Portfolio',
    description:
      'Software engineer specializing in React, TypeScript, and modern web development. Explore my projects and experience.'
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
  other: {
    'theme-color': '#007956'
  }
};

/**
 * @param props - The component accepts children as props.
 * @param props.children - The main site content.
 * @returns The rendered layout and its children.
 * @source
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const websiteSchema = generateWebSiteSchema();
  const personSchema = generatePersonSchema();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <StructuredData data={websiteSchema} />
        <StructuredData data={personSchema} />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          <Page>{children}</Page>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
