import { createSocialCard } from '@/lib/social-card';

export const alt = 'Selected software projects by Jack Maclennan';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return createSocialCard({
    category: 'Selected Projects',
    title: 'Projects',
    subtitle: 'Thoughtful web applications built with modern technologies.',
    imageSrc: '/projects/portfolio.jpg'
  });
}
