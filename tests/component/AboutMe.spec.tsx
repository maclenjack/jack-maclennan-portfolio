import AboutMe from '@pages/about-me/page';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('<AboutMe />', () => {
  it('renders correct heading hierarchy and key elements', () => {
    render(<AboutMe />);

    // Main heading (h1)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();

    // Section headings (h2) - verify structure exists without coupling to copy
    const h2Headings = screen.getAllByRole('heading', { level: 2 });
    expect(h2Headings.length).toBeGreaterThanOrEqual(4); // How I Work, Technical Stack, Education, Explore More, Outside of Code

    // Sub-section headings (h3) - verify nested structure
    const h3Headings = screen.getAllByRole('heading', { level: 3 });
    expect(h3Headings.length).toBeGreaterThanOrEqual(4); // Grounded in Real Use, Root-Cause Focus, Steady Tinkering, Easy to Work With + category headings

    // Navigation links to deep-dive pages exist
    const exploreLinks = screen.getAllByRole('link', { name: /experience|projects/i });
    expect(exploreLinks.length).toBe(2);

    // Contact links exist in sidebar
    const contactLinks = screen.getAllByRole('link', { name: /github|linkedin|jack@jackmaclennan/i });
    expect(contactLinks.length).toBe(3);

    // Portrait image with alt text
    expect(screen.getByRole('img', { name: /portrait/i })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { default: axe } = await import('axe-core');
    const { container } = render(<AboutMe />);
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
