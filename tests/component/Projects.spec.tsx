import { PROJECT_ITEMS } from '@/constants/projects';
import Projects from '@pages/projects/page';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('<Projects />', () => {
  it('renders page structure with heading, description, and project list', () => {
    render(<Projects />);

    // Main heading
    const heading = screen.getByRole('heading', { name: 'Projects' });
    expect(heading).toBeInTheDocument();

    // Description article
    const description = screen.getByRole('article');
    expect(description).toBeInTheDocument();

    // Card list with correct number of items
    const cardList = screen.getByRole('list', { name: 'card list' });
    expect(cardList).toBeInTheDocument();

    const cardItems = screen.getAllByRole('listitem');
    expect(cardItems).toHaveLength(PROJECT_ITEMS.length);

    // Each project has a title heading
    PROJECT_ITEMS.forEach((item) => {
      expect(screen.getByRole('heading', { name: item.title })).toBeInTheDocument();
    });
  });

  it('has no accessibility violations', async () => {
    const { default: axe } = await import('axe-core');
    const { container } = render(<Projects />);
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
