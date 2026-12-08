import { PROJECT_ITEMS } from '@/constants/projects';
import { createSocialCard } from '@/lib/social-card';

export const alt = 'A software project by Jack Maclennan';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

interface ImageProps {
  params: Promise<{ id: string }>;
}

export default async function Image({ params }: ImageProps) {
  const { id } = await params;
  const project = PROJECT_ITEMS.find((item) => item.id === id);

  if (!project) {
    return new Response('Project not found', { status: 404 });
  }

  return createSocialCard({
    category: 'Selected Project',
    title: project.title,
    subtitle: project.subtitle,
    imageSrc: project.imageSrc
  });
}
