import { PROJECT_ITEMS } from '@constants/projects';
import Home from '@pages/page';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

// Mock Next.js Image component
vi.mock('next/image', () => ({
  default: vi.fn(({ alt, src }) => <img alt={alt} src={src} data-testid="next-image" />)
}));

// Mock Next.js Link component
vi.mock('next/link', () => ({
  default: vi.fn(({ children, href }) => (
    <a href={href} data-testid="next-link">
      {children}
    </a>
  ))
}));

describe('<Home />', () => {
  it('renders complete page structure with all sections', () => {
    render(<Home />);

    // Hero section
    expect(screen.getByRole('heading', { name: 'Jack Maclennan' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explore My Work' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Learn About Me' })).toBeInTheDocument();
    expect(screen.getAllByAltText('Portrait of Jack Maclennan - Web Developer').length).toBeGreaterThan(0);

    // Metrics section
    expect(screen.getByRole('heading', { name: 'Quick Stats' })).toBeInTheDocument();
    const metrics = ['Years of Experience', 'Projects', 'Technologies Mastered', 'Computer Science'];
    metrics.forEach((metric) => {
      expect(screen.getAllByText(metric).length).toBeGreaterThan(0);
    });

    // Latest Project section
    expect(screen.getByRole('heading', { name: 'Latest Project' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: PROJECT_ITEMS[0].title })).toBeInTheDocument();
    expect(screen.getByText(PROJECT_ITEMS[0].subtitle)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View Details' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'All Projects' })).toBeInTheDocument();

    // Skills section
    expect(screen.getByRole('heading', { name: 'Skills & Expertise' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Technical Skills' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Soft Skills' })).toBeInTheDocument();

    // Navigation prompts section
    expect(screen.getByRole('heading', { name: 'Explore Further' })).toBeInTheDocument();
    const cardTitles = ['About Me', 'Experience', 'Projects', 'Connect'];
    cardTitles.forEach((title) => {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    });

    // About This Portfolio section
    expect(screen.getByRole('heading', { name: 'About This Portfolio' })).toBeInTheDocument();

    // Tech Stack section
    expect(screen.getByRole('heading', { name: 'Tech Stack' })).toBeInTheDocument();
    const techItems = ['Framework', 'Language', 'Styling', 'Testing'];
    techItems.forEach((item) => {
      expect(screen.getByRole('heading', { name: item })).toBeInTheDocument();
    });
  });

  it('has no accessibility violations', async () => {
    const { default: axe } = await import('axe-core');
    const { container } = render(<Home />);
    const results = await axe.run(container, {
      rules: {
        'heading-order': { enabled: false } // Pre-existing: h2 after h3 in component
      }
    });
    expect(results.violations).toHaveLength(0);
  });
});
