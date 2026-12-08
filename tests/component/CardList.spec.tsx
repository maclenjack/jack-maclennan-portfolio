import CardList from '@/components/card-list/CardList';
import { CardListItemData } from '@/components/card-list/CardListItem';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

const items: CardListItemData[] = [
  {
    id: 'test-id',
    title: 'Test Card',
    subtitle: 'Testing subtitle',
    description: 'This is a test description for the card item.',
    imageSrc: '/test.png',
    href: '/experience/test-id'
  }
];

describe('<CardList />', () => {
  it('renders list with provided cards', () => {
    render(<CardList items={items} />);

    const list = screen.getByRole('list', { name: 'card list' });
    expect(list).toBeInTheDocument();

    const cardTitle = screen.getByText('Test Card');
    const cardSubtitle = screen.getByText('Testing subtitle');
    const cardLink = screen.getByRole('link', { name: /Test Card/i });

    expect(cardTitle).toBeVisible();
    expect(cardSubtitle).toBeVisible();
    expect(cardLink).toHaveAttribute('href', '/experience/test-id');
  });

  it('renders fallback text when no cards are passed', () => {
    render(<CardList items={[]} />);

    expect(screen.getByText('No cards available.')).toBeVisible();
  });

  it('has no accessibility violations', async () => {
    const { default: axe } = await import('axe-core');
    const { container } = render(<CardList items={items} />);
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
