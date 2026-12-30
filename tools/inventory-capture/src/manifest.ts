import type { Page } from '@playwright/test';
import {
  ACCOUNT_SETTINGS_ROUTE,
  WALLET_SETTINGS_ROUTE,
  beforeAccountsListEmpty,
  beforeAccountsListFilteredNoResults,
  beforeAccountsListLoading,
  beforeAccountsRecordCreationFailure,
  beforeAccountsRecordSubmitting,
  beforeAccountsSettingsError,
  beforeAccountsSettingsLoading,
  beforeAccountsSettingsOperationFailure,
  beforeTaxonomyEmpty,
  beforeTaxonomyLoading,
  beforeWalletsListEmpty,
  beforeWalletsListFilteredNoResults,
  beforeWalletsListLoading,
  beforeWalletsRecordCreationFailure,
  beforeWalletsRecordSubmitting,
  beforeWalletsRecordUnavailableCurrency,
  beforeWalletsSettingsError,
  beforeWalletsSettingsLoading,
  beforeWalletsSettingsOperationFailure,
  prepareAccountsListDefault,
  prepareAccountsListEmpty,
  prepareAccountsListFilteredNoResults,
  prepareAccountsListFilterBuilderOpen,
  prepareAccountsListLoading,
  prepareAccountsRecordCreationFailure,
  prepareAccountsRecordDefault,
  prepareAccountsRecordSubmitting,
  prepareAccountsRecordValidationError,
  prepareAccountsSettingsCloseDateEnabled,
  prepareAccountsSettingsConfirmationDialogOpen,
  prepareAccountsSettingsCurrencyEditingEnabled,
  prepareAccountsSettingsDefault,
  prepareAccountsSettingsError,
  prepareAccountsSettingsLoading,
  prepareAccountsSettingsOperationFailure,
  prepareAccountsSettingsValidationError,
  prepareShellDefault,
  prepareShellNavigationDrawerOpen,
  prepareTaxonomyDefault,
  prepareTaxonomyEmpty,
  prepareTaxonomyLoading,
  prepareTaxonomyNewCategoryForm,
  prepareTaxonomyNewGroupForm,
  prepareTaxonomyNodeSelected,
  prepareTaxonomyTimelineEditing,
  prepareTaxonomyUnsavedChangesDialog,
  prepareTaxonomyValidationError,
  scrollDetailsPanelToTop,
  scrollSettingsCardToTop,
  scrollToBottom,
  prepareWalletsListDefault,
  prepareWalletsListEmpty,
  prepareWalletsListFilteredNoResults,
  prepareWalletsListFilterBuilderOpen,
  prepareWalletsListLoading,
  prepareWalletsRecordCreationFailure,
  prepareWalletsRecordDefault,
  prepareWalletsRecordSubmitting,
  prepareWalletsRecordUnavailableCurrency,
  prepareWalletsRecordValidationError,
  prepareWalletsSettingsConfirmationDialogOpen,
  prepareWalletsSettingsCurrencyEditingEnabled,
  prepareWalletsSettingsDefault,
  prepareWalletsSettingsError,
  prepareWalletsSettingsLoading,
  prepareWalletsSettingsOperationFailure,
  prepareWalletsSettingsTimelineEditingEnabled,
  prepareWalletsSettingsValidationError,
} from './interactions';

export type ViewportName = 'desktop' | 'tablet' | 'mobile';

export interface Viewport {
  name: ViewportName;
  width: number;
  height: number;
}

export const VIEWPORTS: readonly Viewport[] = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 834, height: 1112 },
  { name: 'mobile', width: 390, height: 844 },
];

export type SettleMode = 'networkidle' | 'none';

export interface StateTarget {
  /** Lowercase kebab-case state slug; empty string for the default state. */
  slug: string;
  /** Human-readable state label matching the inventory screen document. */
  label: string;
  /** Optional route override; defaults to the owning screen's route. */
  route?: string;
  /** Browser-scoped route stubs registered before navigation. */
  beforeNavigate?: (page: Page) => Promise<void> | void;
  /** Interactions and explicit assertions that put the screen into this state. */
  prepare: (page: Page, viewport: Viewport) => Promise<void>;
  /** Use 'none' when reads or commands are intentionally left pending. */
  settle?: SettleMode;
  /** Keep focus and scroll position (for open select menus). */
  keepFocusAndScroll?: boolean;
  /** Custom cleanup instead of scrolling to the top (for example, focus a lower card). */
  cleanup?: (page: Page, viewport: Viewport) => Promise<void>;
  /** Wait for the command route handler to respond before closing the page,
   *  so held/failed commands never reach the backend. Used for Submitting states. */
  waitForCommandResponse?: boolean;
}

export interface ScreenDefinition {
  /** Stable CLI identifier matching the screenshot filename prefix. */
  id: string;
  title: string;
  route: string;
  /** Screenshot basename without the state suffix or viewport extension. */
  outputPrefix: string;
  states: readonly StateTarget[];
}

export interface CaptureTarget {
  /** Owning screen identifier. */
  screenId: string;
  title: string;
  state: string;
  /** Lowercase kebab-case state slug, or '' for the default state. */
  stateSlug: string;
  route: string;
  /** Output path template relative to inventory/ (or --out). */
  output: string;
  beforeNavigate?: StateTarget['beforeNavigate'];
  prepare: StateTarget['prepare'];
  settle: SettleMode;
  keepFocusAndScroll: boolean;
  cleanup?: StateTarget['cleanup'];
  waitForCommandResponse: boolean;
}

export const SCREENS: readonly ScreenDefinition[] = [
  {
    id: 'app-shell',
    title: 'Application Shell',
    route: '/',
    outputPrefix: 'application/screens/shell/app-shell/screenshots/app-shell',
    states: [
      { slug: '', label: 'Default (Navigation Drawer Closed)', prepare: prepareShellDefault },
      {
        slug: 'navigation-drawer-open',
        label: 'Navigation Drawer Open',
        prepare: prepareShellNavigationDrawerOpen,
      },
    ],
  },
  {
    id: 'accounts-list',
    title: 'Accounts List',
    route: '/bank-accounts',
    outputPrefix: 'application/screens/accounts/list/screenshots/accounts-list',
    states: [
      { slug: '', label: 'Default', prepare: prepareAccountsListDefault },
      {
        slug: 'empty',
        label: 'Empty',
        beforeNavigate: beforeAccountsListEmpty,
        prepare: prepareAccountsListEmpty,
      },
      {
        slug: 'loading',
        label: 'Loading',
        beforeNavigate: beforeAccountsListLoading,
        prepare: prepareAccountsListLoading,
        settle: 'none',
      },
      {
        slug: 'filtered-no-results',
        label: 'Filtered No Results',
        beforeNavigate: beforeAccountsListFilteredNoResults,
        prepare: prepareAccountsListFilteredNoResults,
      },
      {
        slug: 'filter-builder-open',
        label: 'Filter Builder Open',
        prepare: prepareAccountsListFilterBuilderOpen,
      },
    ],
  },
  {
    id: 'accounts-record',
    title: 'Accounts Record',
    route: '/bank-accounts/record',
    outputPrefix: 'application/screens/accounts/record/screenshots/accounts-record',
    states: [
      { slug: '', label: 'Default', prepare: prepareAccountsRecordDefault },
      {
        slug: 'validation-error',
        label: 'Validation Error',
        prepare: prepareAccountsRecordValidationError,
      },
      {
        slug: 'submitting',
        label: 'Submitting',
        beforeNavigate: beforeAccountsRecordSubmitting,
        prepare: prepareAccountsRecordSubmitting,
        settle: 'none',
        cleanup: scrollToBottom,
        waitForCommandResponse: true,
      },
      {
        slug: 'creation-failure',
        label: 'Creation Failure',
        beforeNavigate: beforeAccountsRecordCreationFailure,
        prepare: prepareAccountsRecordCreationFailure,
        settle: 'none',
      },
    ],
  },
  {
    id: 'accounts-settings',
    title: 'Accounts Settings',
    route: ACCOUNT_SETTINGS_ROUTE,
    outputPrefix: 'application/screens/accounts/settings/screenshots/accounts-settings',
    states: [
      { slug: '', label: 'Default (Open or Closed)', prepare: prepareAccountsSettingsDefault },
      {
        slug: 'loading',
        label: 'Loading',
        beforeNavigate: beforeAccountsSettingsLoading,
        prepare: prepareAccountsSettingsLoading,
        settle: 'none',
      },
      {
        slug: 'error',
        label: 'Error',
        beforeNavigate: beforeAccountsSettingsError,
        prepare: prepareAccountsSettingsError,
      },
      {
        slug: 'validation-error',
        label: 'Validation Error',
        prepare: prepareAccountsSettingsValidationError,
      },
      {
        slug: 'confirmation-dialog-open',
        label: 'Confirmation Dialog Open',
        prepare: prepareAccountsSettingsConfirmationDialogOpen,
      },
      {
        slug: 'currency-editing-enabled',
        label: 'Currency Editing Enabled',
        prepare: prepareAccountsSettingsCurrencyEditingEnabled,
        cleanup: (page) => scrollSettingsCardToTop(page, 'Currency'),
      },
      {
        slug: 'close-date-enabled',
        label: 'Close Date Enabled',
        prepare: prepareAccountsSettingsCloseDateEnabled,
        cleanup: (page) => scrollSettingsCardToTop(page, 'Timeline'),
      },
      {
        slug: 'operation-failure',
        label: 'Operation Failure',
        beforeNavigate: beforeAccountsSettingsOperationFailure,
        prepare: prepareAccountsSettingsOperationFailure,
        settle: 'none',
      },
    ],
  },
  {
    id: 'wallets-list',
    title: 'Wallets List',
    route: '/wallets',
    outputPrefix: 'application/screens/wallets/list/screenshots/wallets-list',
    states: [
      { slug: '', label: 'Default', prepare: prepareWalletsListDefault },
      {
        slug: 'empty',
        label: 'Empty',
        beforeNavigate: beforeWalletsListEmpty,
        prepare: prepareWalletsListEmpty,
      },
      {
        slug: 'loading',
        label: 'Loading',
        beforeNavigate: beforeWalletsListLoading,
        prepare: prepareWalletsListLoading,
        settle: 'none',
      },
      {
        slug: 'filtered-no-results',
        label: 'Filtered No Results',
        beforeNavigate: beforeWalletsListFilteredNoResults,
        prepare: prepareWalletsListFilteredNoResults,
      },
      {
        slug: 'filter-builder-open',
        label: 'Filter Builder Open',
        prepare: prepareWalletsListFilterBuilderOpen,
      },
    ],
  },
  {
    id: 'wallets-record',
    title: 'Wallets Record',
    route: '/wallets/record',
    outputPrefix: 'application/screens/wallets/record/screenshots/wallets-record',
    states: [
      { slug: '', label: 'Default', prepare: prepareWalletsRecordDefault },
      {
        slug: 'validation-error',
        label: 'Validation Error',
        prepare: prepareWalletsRecordValidationError,
      },
      {
        slug: 'submitting',
        label: 'Submitting',
        beforeNavigate: beforeWalletsRecordSubmitting,
        prepare: prepareWalletsRecordSubmitting,
        settle: 'none',
        cleanup: scrollToBottom,
        waitForCommandResponse: true,
      },
      {
        slug: 'unavailable-currency',
        label: 'Unavailable Currency',
        beforeNavigate: beforeWalletsRecordUnavailableCurrency,
        prepare: prepareWalletsRecordUnavailableCurrency,
        keepFocusAndScroll: true,
      },
      {
        slug: 'creation-failure',
        label: 'Creation Failure',
        beforeNavigate: beforeWalletsRecordCreationFailure,
        prepare: prepareWalletsRecordCreationFailure,
        settle: 'none',
      },
    ],
  },
  {
    id: 'wallets-settings',
    title: 'Wallets Settings',
    route: WALLET_SETTINGS_ROUTE,
    outputPrefix: 'application/screens/wallets/settings/screenshots/wallets-settings',
    states: [
      {
        slug: '',
        label: 'Default (In use or Not in use)',
        prepare: prepareWalletsSettingsDefault,
      },
      {
        slug: 'loading',
        label: 'Loading',
        beforeNavigate: beforeWalletsSettingsLoading,
        prepare: prepareWalletsSettingsLoading,
        settle: 'none',
      },
      {
        slug: 'error',
        label: 'Error',
        beforeNavigate: beforeWalletsSettingsError,
        prepare: prepareWalletsSettingsError,
      },
      {
        slug: 'validation-error',
        label: 'Validation Error',
        prepare: prepareWalletsSettingsValidationError,
      },
      {
        slug: 'confirmation-dialog-open',
        label: 'Confirmation Dialog Open',
        prepare: prepareWalletsSettingsConfirmationDialogOpen,
      },
      {
        slug: 'currency-editing-enabled',
        label: 'Currency Editing Enabled',
        prepare: prepareWalletsSettingsCurrencyEditingEnabled,
        cleanup: (page) => scrollSettingsCardToTop(page, 'Currency'),
      },
      {
        slug: 'timeline-editing-enabled',
        label: 'Timeline Editing Enabled',
        prepare: prepareWalletsSettingsTimelineEditingEnabled,
        cleanup: (page) => scrollSettingsCardToTop(page, 'Usage Timeline'),
      },
      {
        slug: 'operation-failure',
        label: 'Operation Failure',
        beforeNavigate: beforeWalletsSettingsOperationFailure,
        prepare: prepareWalletsSettingsOperationFailure,
        settle: 'none',
      },
    ],
  },
  {
    id: 'expense-taxonomy-list',
    title: 'Expense Taxonomy List',
    route: '/expense-taxonomy',
    outputPrefix: 'application/screens/expense-taxonomy/list/screenshots/expenseTaxonomy-list',
    states: [
      { slug: '', label: 'Default', prepare: prepareTaxonomyDefault },
      {
        slug: 'empty',
        label: 'Empty',
        beforeNavigate: beforeTaxonomyEmpty,
        prepare: prepareTaxonomyEmpty,
      },
      {
        slug: 'loading',
        label: 'Loading',
        beforeNavigate: beforeTaxonomyLoading,
        prepare: prepareTaxonomyLoading,
        settle: 'none',
      },
      {
        slug: 'node-selected',
        label: 'Node Selected (Group or Category)',
        prepare: prepareTaxonomyNodeSelected,
      },
      {
        slug: 'new-group-form',
        label: 'New Group Form',
        prepare: prepareTaxonomyNewGroupForm,
      },
      {
        slug: 'new-category-form',
        label: 'New Category Form',
        prepare: prepareTaxonomyNewCategoryForm,
        cleanup: scrollDetailsPanelToTop,
      },
      {
        slug: 'timeline-editing',
        label: 'Timeline Editing',
        prepare: prepareTaxonomyTimelineEditing,
        cleanup: scrollDetailsPanelToTop,
      },
      {
        slug: 'validation-error',
        label: 'Validation Error',
        prepare: prepareTaxonomyValidationError,
        cleanup: scrollDetailsPanelToTop,
      },
      {
        slug: 'unsaved-changes-dialog',
        label: 'Unsaved Changes Dialog',
        prepare: prepareTaxonomyUnsavedChangesDialog,
        cleanup: scrollDetailsPanelToTop,
      },
    ],
  },
];

/** Expand every screen state into a concrete capture target. */
export function buildCaptureTargets(
  screens: readonly ScreenDefinition[] = SCREENS,
): CaptureTarget[] {
  return screens.flatMap((screen) =>
    screen.states.map((state) => {
      const suffix = state.slug.length > 0 ? `.${state.slug}` : '';
      return {
        screenId: screen.id,
        title: screen.title,
        state: state.label,
        stateSlug: state.slug,
        route: state.route ?? screen.route,
        output: `${screen.outputPrefix}${suffix}.screenshot-{viewport}.png`,
        beforeNavigate: state.beforeNavigate,
        prepare: state.prepare,
        settle: state.settle ?? 'networkidle',
        keepFocusAndScroll: state.keepFocusAndScroll ?? false,
        cleanup: state.cleanup,
        waitForCommandResponse: state.waitForCommandResponse ?? false,
      };
    }),
  );
}

export const CAPTURE_TARGETS: readonly CaptureTarget[] = buildCaptureTargets();
