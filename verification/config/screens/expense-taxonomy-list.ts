import type { Page, Locator } from '@playwright/test';

export interface ScreenElementMapping {
  uxId: string;
  penpotObjectId?: string;
  locator: (page: Page) => Locator;
}

/**
 * Element locator mapping for the Expense Taxonomy list screen.
 * Replace selectors and Penpot object IDs with values verified
 * against the actual application and Penpot file.
 */
export const expenseTaxonomyListElements: ScreenElementMapping[] = [
  {
    uxId: 'expenseTaxonomy.list.title',
    locator: (page) =>
      page.getByRole('heading', { name: 'Expense Taxonomy', exact: true })
  },
  {
    uxId: 'expenseTaxonomy.list.hierarchyPanel',
    locator: (page) => page.locator('[data-testid="hierarchy-panel"]')
  },
  {
    uxId: 'expenseTaxonomy.list.detailsPanel',
    locator: (page) => page.locator('[data-testid="details-panel"]')
  }
];
