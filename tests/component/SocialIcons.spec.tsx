import SocialIcons from '@components/page/nav-bar/SocialIcons';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('<SocialIcons />', () => {
  it('renders social links with correct hrefs', () => {
    render(<SocialIcons />);

    const emailLink = screen.getByRole('link', { name: 'email' });
    expect(emailLink).toBeInTheDocument();
    expect(emailLink).toHaveAttribute('href', 'mailto:jack@jackmaclennan.dev');

    const githubLink = screen.getByRole('link', { name: 'github' });
    expect(githubLink).toBeInTheDocument();
    expect(githubLink).toHaveAttribute('href', 'https://github.com/maclenjack/');

    const linkedinLink = screen.getByRole('link', { name: 'linkedin' });
    expect(linkedinLink).toBeInTheDocument();
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/jack-maclennan/');
  });

  it('has no accessibility violations', async () => {
    const { default: axe } = await import('axe-core');
    const { container } = render(<SocialIcons />);
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
