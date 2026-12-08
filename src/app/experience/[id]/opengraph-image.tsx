import { getExperienceItemById } from '@/constants/experience';
import { createSocialCard } from '@/lib/social-card';

export const alt = "A professional role from Jack Maclennan's experience";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

interface ImageProps {
  params: Promise<{ id: string }>;
}

export default async function Image({ params }: ImageProps) {
  const { id } = await params;
  const experience = getExperienceItemById(id);

  if (!experience) {
    return new Response('Experience not found', { status: 404 });
  }

  return createSocialCard({
    category: 'Professional Experience',
    title: experience.title,
    subtitle: experience.subtitle,
    imageSrc: experience.imageSrc,
    imageFit: experience.id === 'independent-developer' ? 'cover' : 'contain'
  });
}
