import { AxeBuilder } from '@axe-core/playwright';
import { cardListTest } from '@fixtures/CardList';
import { experienceTest } from '@fixtures/Experience';
import { navBarTest } from '@fixtures/NavBar';
import { EXPECTED_CONTENT, TEST_EXPERIENCE } from '@fixtures/test-data';
import { expect, mergeTests } from '@playwright/test';
import { CardListItem } from '../fixtures/CardList';

const test = mergeTests(experienceTest, navBarTest, cardListTest);

const { describe } = test;

describe('all devices', () => {
  describe('AxeBuilder.analyze', () => {
    test('has no accessibility violations', async ({ page }) => {
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations, 'no accessibility violations').toEqual([]);
    });
  });

  test('<NavBar /> renders correctly', async ({ navBar }) => {
    expect(await navBar.rendersCorrectly()).toBeTruthy();
  });

  test('renders experience page header and description', async ({ page }) => {
    const { experience } = EXPECTED_CONTENT;
    await expect(page.getByRole('heading', { name: experience.heading }), 'page title should be visible').toBeVisible();
    await expect(page.getByText(experience.description), 'page description should be visible').toBeVisible();
  });

  test('renders experience card data', async ({ cardList }) => {
    await expect(cardList.getListItems(), 'correct number of card items').toHaveCount(TEST_EXPERIENCE.length);

    for (const [index, item] of TEST_EXPERIENCE.entries()) {
      const cardItem = new CardListItem(cardList.getWrapper(), cardList.getListItemByIndex(index));
      await cardItem.expectTitleText(item.title);
      await cardItem.expectSubtitleText(item.subtitle);
    }
  });
});
