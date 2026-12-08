import { PROJECT_ITEMS } from '@constants/projects';
import ProjectIdPage from '@pages/projects/[id]/page';
import { render, screen } from '@testing-library/react';
import { notFound } from 'next/navigation';
import { beforeEach, describe, expect, it, vi } from 'vitest';

// Mock Next.js navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND');
  })
}));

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

const mockProject = PROJECT_ITEMS[0];

describe('<ProjectIdPage />', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders project details for valid project id', async () => {
    const ResolvedComponent = await ProjectIdPage({
      params: Promise.resolve({ id: mockProject.id })
    });

    render(ResolvedComponent);

    // Page renders project title
    expect(screen.getByRole('heading', { name: mockProject.title })).toBeInTheDocument();

    // Subtitle is rendered
    expect(screen.getByText(mockProject.subtitle)).toBeInTheDocument();

    // Description article
    const description = screen.getByRole('article', { name: 'project description' });
    expect(description).toBeInTheDocument();

    // Technologies are rendered
    mockProject.technologies.forEach((tech) => {
      expect(screen.getByText(tech)).toBeInTheDocument();
    });

    // Date is rendered
    expect(screen.getByText(mockProject.date)).toBeInTheDocument();

    // GitHub link present
    expect(screen.getAllByText('GitHub').length).toBeGreaterThan(0);

    // Back to projects link present
    expect(screen.getAllByText('Back to Projects').length).toBeGreaterThan(0);

    // Project image rendered
    expect(screen.getByTestId('next-image')).toBeInTheDocument();
  });

  it('calls notFound() for invalid project id', async () => {
    expect.assertions(1);

    try {
      await ProjectIdPage({
        params: Promise.resolve({ id: 'invalid-project-id' })
      });
    } catch (_error) {
      expect(notFound).toHaveBeenCalled();
    }
  });

  it('has no accessibility violations', async () => {
    const { default: axe } = await import('axe-core');
    const ResolvedComponent = await ProjectIdPage({
      params: Promise.resolve({ id: mockProject.id })
    });
    const { container } = render(ResolvedComponent);
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
