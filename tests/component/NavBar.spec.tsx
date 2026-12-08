import NavBar from '@/components/page/nav-bar/NavBar';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('<NavBar />', () => {
  it('renders logo link and navigation structure', () => {
    render(<NavBar />);

    // Logo link - now uses visible text as accessible name
    const logoLink = screen.getByRole('link', { name: 'Jack Maclennan' });
    expect(logoLink).toBeInTheDocument();
    expect(logoLink).toHaveAttribute('href', '/');

    // Navigation landmark
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { default: axe } = await import('axe-core');
    const { container } = render(<NavBar />);
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
