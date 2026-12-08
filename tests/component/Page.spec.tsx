import Page from '@components/page/Page';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('<Page />', () => {
  it('renders NavBar and children', () => {
    render(
      <Page>
        <h1>child</h1>
      </Page>
    );

    // NavBar renders
    const navBar = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(navBar).toBeInTheDocument();

    // Children render
    const children = screen.getByRole('heading', { name: 'child' });
    expect(children).toBeInTheDocument();
    expect(children).toHaveTextContent('child');
  });

  it('has no accessibility violations', async () => {
    const { default: axe } = await import('axe-core');
    const { container } = render(
      <Page>
        <h1>child</h1>
      </Page>
    );
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
