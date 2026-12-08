import HamburgerMenu from '@components/page/nav-bar/HamburgerMenu';
import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const setWindowSize = (width: number, height: number) => {
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: width
  });
  Object.defineProperty(window, 'innerHeight', {
    writable: true,
    configurable: true,
    value: height
  });
  window.dispatchEvent(new Event('resize'));
};

describe('<HamburgerMenu />', () => {
  describe('inactive (mobile viewport)', () => {
    beforeEach(async () => {
      setWindowSize(375, 667);
      render(<HamburgerMenu />);
    });
    afterEach(() => {
      cleanup();
    });

    it('renders hamburger button', () => {
      const hamburgerButton = screen.getByRole('button', { name: 'open hamburger menu' });
      expect(hamburgerButton).toBeInTheDocument();
      expect(hamburgerButton).toBeVisible();
    });

    it('does not render modal content', () => {
      expect(screen.queryByText('Menu')).not.toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'exit hamburger menu' })).not.toBeInTheDocument();
      expect(screen.queryByText('Connect')).not.toBeInTheDocument();
      expect(screen.queryByRole('group', { name: 'Social links' })).not.toBeInTheDocument();
      expect(screen.queryByText('Explore')).not.toBeInTheDocument();
      expect(screen.queryByRole('navigation', { name: 'Site links' })).not.toBeInTheDocument();
    });
  });

  describe('active (mobile viewport)', () => {
    const user = userEvent.setup();

    beforeEach(async () => {
      setWindowSize(375, 667);
      render(<HamburgerMenu />);
      await user.click(screen.getByRole('button', { name: 'open hamburger menu' }));
    });
    afterEach(() => {
      cleanup();
      vi.resetAllMocks();
    });
    afterAll(() => {
      vi.clearAllMocks();
    });

    it('renders hamburger button', () => {
      const hamburgerButton = screen.getByRole('button', { name: 'open hamburger menu' });
      expect(hamburgerButton).toBeInTheDocument();
      expect(hamburgerButton).toBeVisible();
    });

    it('renders modal with menu title', () => {
      expect(screen.getByText('Menu')).toBeInTheDocument();
    });

    it('renders close button', () => {
      const closeButton = screen.getByRole('button', { name: 'exit hamburger menu' });
      expect(closeButton).toBeInTheDocument();
      expect(closeButton).toBeVisible();
    });

    it('renders social icons section', () => {
      expect(screen.getByText('Connect')).toBeInTheDocument();
      expect(screen.getByRole('group', { name: 'Social links' })).toBeInTheDocument();
    });

    it('renders site links section', () => {
      expect(screen.getByText('Explore')).toBeInTheDocument();
      expect(screen.getByRole('navigation', { name: 'Site links' })).toBeInTheDocument();
    });

    it('closes modal when close button is clicked', async () => {
      await user.click(screen.getByRole('button', { name: 'exit hamburger menu' }));
      expect(screen.queryByText('Menu')).not.toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'exit hamburger menu' })).not.toBeInTheDocument();
    });

    it('closes modal when backdrop is clicked', async () => {
      const backdrop = document.querySelector('.fixed.inset-0.bg-black\\/50');
      if (backdrop) {
        await user.click(backdrop);
      }
      expect(screen.queryByText('Menu')).not.toBeInTheDocument();
    });

    it('closes modal when escape key is pressed', async () => {
      await user.keyboard('{Escape}');
      expect(screen.queryByText('Menu')).not.toBeInTheDocument();
    });

    it('closes modal when screen size increases past 768', async () => {
      expect(screen.getByText('Menu')).toBeInTheDocument();
      await act(async () => {
        setWindowSize(1024, 768);
      });
      await waitFor(() => {
        expect(screen.queryByText('Menu')).not.toBeInTheDocument();
      });
    });
  });

  it('has no accessibility violations', async () => {
    const { default: axe } = await import('axe-core');
    const { container } = render(<HamburgerMenu />);
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
