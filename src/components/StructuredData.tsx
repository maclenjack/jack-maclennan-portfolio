'use client';

interface StructuredDataProps {
  data: Record<string, unknown>;
}

/**
 * Component to render JSON-LD structured data
 * This runs on client-side to avoid hydration issues with Next.js
 */
export default function StructuredData({ data }: StructuredDataProps) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
