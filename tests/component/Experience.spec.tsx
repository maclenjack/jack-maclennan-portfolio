import Experience from '@pages/experience/page';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('<Experience />', () => {
  it('renders page heading', () => {
    render(<Experience />);

    const heading = screen.getByRole('heading', { name: 'Experience' });
    expect(heading).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { default: axe } = await import('axe-core');
    const { container } = render(<Experience />);
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
