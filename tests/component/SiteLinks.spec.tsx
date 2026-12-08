import SiteLinks from '@components/page/nav-bar/SiteLinks';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('<SiteLinks />', () => {
  it('renders navigation with site links', () => {
    render(<SiteLinks />);

    const navigation = screen.getByRole('navigation');
    expect(navigation).toBeInTheDocument();

    const links = screen.getAllByRole('link');
    expect(links.length).toBe(4); // projects, experience, about me, docs

    const linkNames = links.map((link) => link.textContent?.toLowerCase());
    expect(linkNames).toContain('projects');
    expect(linkNames).toContain('experience');
    expect(linkNames).toContain('about me');
    expect(linkNames).toContain('docs');
  });

  it('has no accessibility violations', async () => {
    const { default: axe } = await import('axe-core');
    const { container } = render(<SiteLinks />);
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
