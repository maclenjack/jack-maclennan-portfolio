import { AxeBuilder } from '@axe-core/playwright';
import { hamburgerMenuTest } from '@fixtures/HamburgerMenu';
import { homeTest } from '@fixtures/Home';
import { navBarTest } from '@fixtures/NavBar';
import Select from '@fixtures/Select';
import ThemeSelect from '@fixtures/ThemeSelect';
import { EXPECTED_CONTENT, getFirstTestProject } from '@fixtures/test-data';
import { expect, mergeTests } from '@playwright/test';

const test = mergeTests(homeTest, navBarTest, hamburgerMenuTest);

const { describe } = test;

describe('all devices', () => {
  describe('AxeBuilder.analyze', () => {
    test('has no accessibility violations', async ({ page }) => {
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations, 'no accessibility violations').toEqual([]);
    });
  });

  describe('Home page content', () => {
    test('renders hero section correctly', async ({ page }) => {
      const { hero } = EXPECTED_CONTENT.home;
      // Check main heading (in main content area)
      await expect(
        page.getByRole('main').getByRole('heading', { name: hero.name, level: 1 }),
        'main heading should be visible'
      ).toBeVisible();
      // Check subtitle
      await expect(page.getByText(hero.subtitle), 'subtitle should be visible').toBeVisible();
      // Check Web Developer badge (the span in the hero section - first occurrence)
      await expect(
        page.getByRole('main').getByText(hero.badge).first(),
        'Web Developer badge should be visible'
      ).toBeVisible();
      // Check buttons
      await expect(
        page.getByRole('link', { name: hero.ctaPrimary }),
        'Explore My Work button should be visible'
      ).toBeVisible();
      await expect(
        page.getByRole('link', { name: hero.ctaSecondary }),
        'Learn About Me button should be visible'
      ).toBeVisible();
      // Check portrait image
      await expect(
        page.getByAltText('Portrait of Jack Maclennan - Web Developer').first(),
        'portrait image should be present'
      ).toBeVisible();
    });

    test('renders metrics section correctly', async ({ page }) => {
      const { metrics } = EXPECTED_CONTENT.home;
      // Check section heading
      await expect(
        page.getByRole('heading', { name: metrics.heading }),
        'Quick Stats heading should be visible'
      ).toBeVisible();
      // Check metric labels (in the metrics section, not nav links)
      for (const metric of metrics.labels) {
        await expect(
          page.getByRole('main').getByText(metric).first(),
          `metric "${metric}" should be visible`
        ).toBeVisible();
      }
      // Check metric values (dynamic years of experience)
      const plusValues = page.getByText(/\+$/);
      await expect(plusValues, 'should have at least two "+" values').toHaveCount(2);
    });

    test('renders featured project section correctly', async ({ page }) => {
      const { featuredProject } = EXPECTED_CONTENT.home;
      const project = getFirstTestProject();
      // Check section heading
      await expect(
        page.getByRole('heading', { name: featuredProject.heading }),
        'Latest Project heading should be visible'
      ).toBeVisible();
      // Check project title
      await expect(page.getByRole('heading', { name: project.title }), 'project title should be visible').toBeVisible();
      // Check project subtitle
      await expect(page.getByText(project.subtitle), 'project subtitle should be visible').toBeVisible();
      // Check project description (partial match)
      await expect(
        page.getByText(project.description.substring(0, 50)),
        'project description should be visible'
      ).toBeVisible();
      // Check technologies
      for (const tech of project.technologies.slice(0, 4)) {
        await expect(page.getByText(tech).first(), `technology "${tech}" should be visible`).toBeVisible();
      }
      // Check links
      await expect(
        page.getByRole('link', { name: featuredProject.viewDetails }),
        'View Details link should be visible'
      ).toBeVisible();
      await expect(
        page.getByRole('link', { name: featuredProject.allProjects }),
        'All Projects link should be visible'
      ).toBeVisible();
      // Check project image
      await expect(
        page.getByAltText(`${project.title} - ${project.subtitle}`),
        'project image should be present'
      ).toBeVisible();
    });

    test('renders skills section correctly', async ({ page }) => {
      const { skills } = EXPECTED_CONTENT.home;
      // Check section heading
      await expect(
        page.getByRole('heading', { name: skills.heading }),
        'Skills & Expertise heading should be visible'
      ).toBeVisible();
      // Check technical skills heading
      await expect(
        page.getByRole('heading', { name: skills.technical }),
        'Technical Skills heading should be visible'
      ).toBeVisible();
      // Check technical skills badges
      for (const skill of skills.technicalSkills) {
        await expect(page.getByText(skill).first(), `technical skill "${skill}" should be visible`).toBeVisible();
      }
      // Check soft skills heading
      await expect(
        page.getByRole('heading', { name: skills.soft }),
        'Soft Skills heading should be visible'
      ).toBeVisible();
      // Check soft skills badges
      for (const skill of skills.softSkills) {
        await expect(page.getByText(skill).first(), `soft skill "${skill}" should be visible`).toBeVisible();
      }
    });

    test('renders navigation prompts section correctly', async ({ page }) => {
      const { navigation } = EXPECTED_CONTENT.home;
      // Check section heading
      await expect(
        page.getByRole('heading', { name: navigation.heading }),
        'Explore Further heading should be visible'
      ).toBeVisible();
      // Check navigation cards titles
      for (const card of navigation.cards) {
        await expect(
          page.getByRole('heading', { name: card.title }),
          `card title "${card.title}" should be visible`
        ).toBeVisible();
      }
      // Check card descriptions
      for (const card of navigation.cards) {
        await expect(
          page.getByText(card.description),
          `card description "${card.description}" should be visible`
        ).toBeVisible();
      }
      // Check GitHub and LinkedIn links (in the Connect card)
      for (const link of navigation.links) {
        await expect(page.getByRole('link', { name: link }).last(), `${link} link should be visible`).toBeVisible();
      }
    });
  });

  describe('<NavBar />', () => {
    test('renders correctly', async ({ navBar }) => {
      expect(await navBar.rendersCorrectly()).toBeTruthy();
    });

    test('logo link navigates to /', async ({ page, navBar }) => {
      await page.goto(`/projects`);
      await navBar.getLogo().click();
      await expect(page, 'url is correct').toHaveURL('/');
    });

    describe('<ThemeSelect />', () => {
      describe('<Select />', () => {
        test('<Menu /> is visible on <Button /> click', async ({ navBar }) => {
          const select: Select = new Select(navBar.getThemeSelect().getWrapper());
          await expect(select.getMenu(), 'custom select menu is hidden when closed').toBeHidden();
          await select.getButton().click();
          await expect(select.getMenu(), 'custom select menu is visible when open').toBeVisible();
        });
      });

      type TestOption = { theme: string; themeName: string };
      const testOptions: Array<TestOption> = [
        { theme: 'light', themeName: 'light-mode' },
        { theme: 'dark', themeName: 'dark-mode' },
        { theme: 'system', themeName: 'system-default' }
      ];
      testOptions.forEach(({ theme, themeName }: TestOption, i: number) => {
        test(`set theme to ${themeName}`, async ({ navBar }) => {
          const themeSelect: ThemeSelect = navBar.getThemeSelect();
          await themeSelect.setTheme(testOptions[(i + 1) % 3].themeName);
          await themeSelect.setTheme(themeName);
          const resolvedTheme = await themeSelect.getTheme();
          expect(resolvedTheme, 'stored theme value is correct').toEqual(theme);
        });
      });
    });
  });
});

describe('mobile', () => {
  describe('<NavBar />', () => {
    describe('<HamburgerMenu />', () => {
      test('renders modal on icon click', async ({ hamburgerMenu }) => {
        await expect(hamburgerMenu.getModal().getWrapper(), 'modal is hidden when closed').toBeHidden();
        await hamburgerMenu.openModal();
        await expect(hamburgerMenu.getModal().getWrapper(), 'modal is visible when open').toBeVisible();
      });

      test('renders modal correctly', async ({ hamburgerMenu }) => {
        await hamburgerMenu.openModal();
        expect(await hamburgerMenu.getModal().rendersCorrectly()).toBeTruthy();
      });

      test('modal is hidden on close', async ({ hamburgerMenu }) => {
        await hamburgerMenu.openModal();
        await expect(hamburgerMenu.getModal().getWrapper(), 'modal is visible when open').toBeVisible();
        await hamburgerMenu.getModal().closeModal();
        await expect(hamburgerMenu.getModal().getWrapper(), 'modal is hidden when closed').toBeHidden();
      });

      describe('<SiteLinks />', () => {
        test('navigates correctly', async ({ page, hamburgerMenu }) => {
          expect(
            await hamburgerMenu
              .getModal()
              .getSiteLinks()
              .navigatesCorrectly(page, async () => {
                await hamburgerMenu.openModal();
              })
          ).toBeTruthy();
        });
      });
    });
  });
});

describe('desktop', () => {
  describe('<NavBar />', () => {
    test('components are tabbable', async ({ page, navBar }) => {
      await page.keyboard.press('Tab');
      await expect(navBar.getLogo(), 'logo focused on tab').toBeFocused();

      for (let i: number = 0; i < (await navBar.getSiteLinks().getListLength()); i++) {
        await page.keyboard.press('Tab');
        await expect(
          navBar.getSiteLinks().getListItemByIndex(i),
          `site link at index ${i} focused on tab`
        ).toBeFocused();
      }

      for (let i: number = 0; i < (await navBar.getSocialIcons().getListLength()); i++) {
        await page.keyboard.press('Tab');
        await expect(
          navBar.getSocialIcons().getListItemByIndex(i),
          `social icon at index ${i} focused on tab`
        ).toBeFocused();
      }

      await page.keyboard.press('Tab');
      await expect(navBar.getThemeSelect().getButton(), 'theme select focused on tab').toBeFocused();
    });

    describe('<SiteLinks />', () => {
      test('renders correctly', async ({ navBar }) => {
        expect(await navBar.getSiteLinks().rendersCorrectly()).toBeTruthy();
      });

      test('links navigate correctly', async ({ page, navBar }) => {
        expect(await navBar.getSiteLinks().navigatesCorrectly(page)).toBeTruthy();
      });
    });

    describe('<SocialIcons />', () => {
      test('renders correctly', async ({ navBar }) => {
        expect(await navBar.getSocialIcons().rendersCorrectly()).toBeTruthy();
      });
    });
  });
});
