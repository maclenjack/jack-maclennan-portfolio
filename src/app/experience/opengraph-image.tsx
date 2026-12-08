import { createSocialCard } from '@/lib/social-card';

export const alt = 'Professional experience of Jack Maclennan';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return createSocialCard({
    category: 'Professional Experience',
    title: 'Experience',
    subtitle: 'Software development, operations, and customer service.',
    imageSrc: '/experience/crichq.png',
    imageFit: 'contain'
  });
}
