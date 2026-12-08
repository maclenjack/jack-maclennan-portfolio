import { createSocialCard } from '@/lib/social-card';

export const alt = 'Jack Maclennan, software engineer in Wellington, New Zealand';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return createSocialCard({
    category: 'About Me',
    title: 'Jack Maclennan',
    subtitle: 'Software engineer with experience across development, operations, and customer service.',
    imageSrc: '/about-me/me.jpg'
  });
}
