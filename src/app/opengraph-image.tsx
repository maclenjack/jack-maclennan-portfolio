import { createSocialCard } from '@/lib/social-card';

export const alt = 'Jack Maclennan, software engineer in Wellington, New Zealand';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return createSocialCard({
    category: 'Software Engineer',
    title: 'Jack Maclennan',
    subtitle: 'Building thoughtful software in Wellington, New Zealand.',
    imageSrc: '/about-me/me.jpg'
  });
}
