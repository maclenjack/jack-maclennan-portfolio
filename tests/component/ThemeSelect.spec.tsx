import ThemeSelect from '@components/theme-select/ThemeSelect';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';

describe('<ThemeSelect />', () => {
  beforeEach(() => {
    render(<ThemeSelect />);
  });

  it('renders theme select button and options', () => {
    // Default theme is "System default"
    const button = screen.getByRole('button', { name: 'System default' });
    expect(button).toBeInTheDocument();
    expect(button).toBeVisible();

    // Default state - no listbox visible
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('opens dropdown and shows theme options on click', async () => {
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'System default' }));

    const listbox = screen.getByRole('listbox');
    expect(listbox).toBeInTheDocument();

    const options = screen.getAllByRole('option');
    expect(options.length).toBe(3); // light, dark, system
  });

  it('updates localStorage and selected theme on option selection', async () => {
    const user = userEvent.setup();
    localStorage.setItem('theme', 'system');

    await user.click(screen.getByRole('button', { name: 'System default' }));
    const options = screen.getAllByRole('option');

    // Click 'dark' option
    const darkOption = options.find((opt) => opt.textContent?.toLowerCase().includes('dark'));
    if (darkOption) {
      await user.click(darkOption);
    }

    expect(localStorage.getItem('theme')).toEqual('dark');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { default: axe } = await import('axe-core');
    const { container } = render(<ThemeSelect />);
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
