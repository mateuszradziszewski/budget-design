import {
  DATASET,
  type BankAccountSeed,
  type ExpenseCategoryGroupSeed,
  type IntervalTimeline,
  type WalletSeed,
} from './dataset';
import {
  InventoryBackendClient,
  type BankAccountReadModel,
  type TaxonomyNodeReadModel,
  type WalletReadModel,
} from './backend';

export interface EnsureDatasetOptions {
  /** Remove all existing taxonomy nodes before seeding taxonomy. */
  resetTaxonomy?: boolean;
}

export interface EnsureDatasetResult {
  /** Human-readable list of changes made during this run. */
  actions: string[];
}

class SeedConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SeedConflictError';
  }
}

function valuesDiffer(actual: string | null | undefined, expected: string): boolean {
  return (actual ?? '') !== expected;
}

function instantEquals(
  actual: string | null | undefined,
  expected: string | null | undefined,
): boolean {
  if (!actual || !expected) {
    return !actual && !expected;
  }
  return Date.parse(actual) === Date.parse(expected);
}

function timelineEquals(
  actual: IntervalTimeline | null | undefined,
  expected: IntervalTimeline,
): boolean {
  if (!actual || !Array.isArray(actual.intervals)) {
    return false;
  }
  if (actual.intervals.length !== expected.intervals.length) {
    return false;
  }
  return actual.intervals.every((interval, index) => {
    const expectedInterval = expected.intervals[index];
    if (!expectedInterval) {
      return false;
    }
    return (
      instantEquals(interval.startInstant, expectedInterval.startInstant) &&
      instantEquals(interval.endInstant, expectedInterval.endInstant)
    );
  });
}

function formatAccountList(accounts: BankAccountReadModel[]): string {
  return accounts
    .map((account) => `"${account.name}" (${account.number})`)
    .join(', ');
}

function formatWalletList(wallets: WalletReadModel[]): string {
  return wallets.map((wallet) => `"${wallet.name}" (${wallet.currency})`).join(', ');
}

function accountFieldMismatches(
  actual: BankAccountReadModel,
  expected: BankAccountSeed,
): string[] {
  const mismatches: string[] = [];
  if (actual.name !== expected.name) {
    mismatches.push(`name is "${actual.name}", expected "${expected.name}"`);
  }
  if (valuesDiffer(actual.description, expected.description)) {
    mismatches.push(
      `description is "${actual.description ?? ''}", expected "${expected.description}"`,
    );
  }
  if (actual.currency !== expected.currency) {
    mismatches.push(`currency is ${actual.currency}, expected ${expected.currency}`);
  }
  if (!instantEquals(actual.openedAt, expected.openedAt)) {
    mismatches.push(
      `openedAt is ${actual.openedAt}, expected ${expected.openedAt}`,
    );
  }
  if (
    expected.closedAt !== null &&
    actual.closedAt !== null &&
    !instantEquals(actual.closedAt, expected.closedAt)
  ) {
    mismatches.push(
      `closedAt is ${actual.closedAt}, expected ${expected.closedAt}`,
    );
  }
  return mismatches;
}

function walletFieldMismatches(
  actual: WalletReadModel,
  expected: WalletSeed,
): string[] {
  const mismatches: string[] = [];
  if (actual.name !== expected.name) {
    mismatches.push(`name is "${actual.name}", expected "${expected.name}"`);
  }
  if (!timelineEquals(actual.usageTimeline, expected.usageTimeline)) {
    mismatches.push('usage timeline does not match the seeded timeline');
  }
  return mismatches;
}

function taxonomyMismatches(
  actualGroups: TaxonomyNodeReadModel[],
  childrenByGroupId: Map<string, TaxonomyNodeReadModel[]>,
  expectedGroups: ExpenseCategoryGroupSeed[],
): string[] {
  const mismatches: string[] = [];
  if (actualGroups.length !== expectedGroups.length) {
    mismatches.push(
      `expected ${expectedGroups.length} groups, found ${actualGroups.length}`,
    );
  }

  const maxGroups = Math.max(actualGroups.length, expectedGroups.length);
  for (let groupIndex = 0; groupIndex < maxGroups; groupIndex += 1) {
    const actualGroup = actualGroups[groupIndex];
    const expectedGroup = expectedGroups[groupIndex];

    if (!actualGroup && expectedGroup) {
      mismatches.push(`missing group "${expectedGroup.name}"`);
      continue;
    }
    if (actualGroup && !expectedGroup) {
      mismatches.push(`unexpected group "${actualGroup.name}"`);
      continue;
    }
    if (!actualGroup || !expectedGroup) {
      continue;
    }

    if (actualGroup.nodeType !== 'GROUP' || actualGroup.name !== expectedGroup.name) {
      mismatches.push(
        `group ${groupIndex + 1} is "${actualGroup.name}" (${actualGroup.nodeType}), expected "${expectedGroup.name}"`,
      );
      continue;
    }
    if (valuesDiffer(actualGroup.description, expectedGroup.description)) {
      mismatches.push(
        `group "${expectedGroup.name}" description is "${actualGroup.description ?? ''}", expected "${expectedGroup.description}"`,
      );
    }

    const actualChildren = childrenByGroupId.get(actualGroup.nodeId) ?? [];
    if (actualChildren.length !== expectedGroup.categories.length) {
      mismatches.push(
        `group "${expectedGroup.name}" has ${actualChildren.length} categories, expected ${expectedGroup.categories.length}`,
      );
    }

    const maxCategories = Math.max(actualChildren.length, expectedGroup.categories.length);
    for (let categoryIndex = 0; categoryIndex < maxCategories; categoryIndex += 1) {
      const actualCategory = actualChildren[categoryIndex];
      const expectedCategory = expectedGroup.categories[categoryIndex];
      if (!actualCategory && expectedCategory) {
        mismatches.push(
          `group "${expectedGroup.name}" is missing category "${expectedCategory.name}"`,
        );
        continue;
      }
      if (actualCategory && !expectedCategory) {
        mismatches.push(
          `group "${expectedGroup.name}" has unexpected category "${actualCategory.name}"`,
        );
        continue;
      }
      if (!actualCategory || !expectedCategory) {
        continue;
      }
      if (
        actualCategory.nodeType !== 'CATEGORY' ||
        actualCategory.name !== expectedCategory.name
      ) {
        mismatches.push(
          `group "${expectedGroup.name}" category ${categoryIndex + 1} is "${actualCategory.name}" (${actualCategory.nodeType}), expected "${expectedCategory.name}"`,
        );
        continue;
      }
      if (valuesDiffer(actualCategory.description, expectedCategory.description)) {
        mismatches.push(
          `category "${expectedCategory.name}" description is "${actualCategory.description ?? ''}", expected "${expectedCategory.description}"`,
        );
      }
      if (
        Boolean(actualCategory.compulsoryCostOfLiving) !==
        expectedCategory.compulsoryCostOfLiving
      ) {
        mismatches.push(
          `category "${expectedCategory.name}" essential flag is ${Boolean(actualCategory.compulsoryCostOfLiving)}, expected ${expectedCategory.compulsoryCostOfLiving}`,
        );
      }
      if (
        !timelineEquals(
          actualCategory.applicabilityTimeline,
          expectedCategory.applicabilityTimeline,
        )
      ) {
        mismatches.push(
          `category "${expectedCategory.name}" applicability timeline does not match the seeded timeline`,
        );
      }
    }
  }

  return mismatches;
}

function resetGuidance(): string {
  return [
    'This tool never wipes databases or deletes unexpected data.',
    'Use a dedicated local/test database.',
    'For a clean slate on the local dev stack, stop the app and run .dev/scripts/budget-dev reset-db (destructive), then .dev/scripts/budget-dev start-stack and .dev/scripts/budget-dev init-db.',
  ].join(' ');
}

/**
 * Ensure the backend contains the realistic dataset, or abort before mutating
 * anything if unexpected data is present.
 *
 * Existing rows may be a subset of the expected dataset; missing rows are
 * created and account open/closed state is reconciled. Anything else aborts.
 */
export async function ensureInventoryDataset(
  client: InventoryBackendClient,
  options: EnsureDatasetOptions = {},
): Promise<EnsureDatasetResult> {
  const actions: string[] = [];
  const resetTaxonomy = options.resetTaxonomy ?? false;

  const [existingAccounts, existingWallets, existingRootNodes] = await Promise.all([
    client.fetchAccounts(),
    client.fetchWallets(),
    client.fetchRootNodes(),
  ]);

  // -------------------------------------------------------------------------
  // Preflight validation (no mutations before all existing data is validated)
  // -------------------------------------------------------------------------

  const expectedAccountsByNumber = new Map(
    DATASET.accounts.map((account) => [account.number, account]),
  );
  const unexpectedAccounts = existingAccounts.filter(
    (account) => !expectedAccountsByNumber.has(account.number),
  );
  if (unexpectedAccounts.length > 0) {
    throw new SeedConflictError(
      `Unexpected bank account(s) exist: ${formatAccountList(unexpectedAccounts)}. ` +
        `Expected accounts are: ${DATASET.accounts.map((account) => `"${account.name}" (${account.number})`).join(', ')}. ` +
        resetGuidance(),
    );
  }

  for (const existingAccount of existingAccounts) {
    const expectedAccount = expectedAccountsByNumber.get(existingAccount.number);
    if (!expectedAccount) {
      continue;
    }
    const mismatches = accountFieldMismatches(existingAccount, expectedAccount);
    if (mismatches.length > 0) {
      throw new SeedConflictError(
        `Bank account "${existingAccount.name}" (${existingAccount.number}) does not match the expected dataset: ${mismatches.join('; ')}. ` +
          resetGuidance(),
      );
    }
  }

  const expectedWalletsByCurrency = new Map(
    DATASET.wallets.map((wallet) => [wallet.currency, wallet]),
  );
  const unexpectedWallets = existingWallets.filter(
    (wallet) => !expectedWalletsByCurrency.has(wallet.currency as WalletSeed['currency']),
  );
  if (unexpectedWallets.length > 0) {
    throw new SeedConflictError(
      `Unexpected wallet(s) exist: ${formatWalletList(unexpectedWallets)}. ` +
        `Expected wallets are: ${DATASET.wallets.map((wallet) => `"${wallet.name}" (${wallet.currency})`).join(', ')}. ` +
        resetGuidance(),
    );
  }

  for (const existingWallet of existingWallets) {
    const expectedWallet = expectedWalletsByCurrency.get(
      existingWallet.currency as WalletSeed['currency'],
    );
    if (!expectedWallet) {
      continue;
    }
    const mismatches = walletFieldMismatches(existingWallet, expectedWallet);
    if (mismatches.length > 0) {
      throw new SeedConflictError(
        `Wallet "${existingWallet.name}" (${existingWallet.currency}) does not match the expected dataset: ${mismatches.join('; ')}. ` +
          resetGuidance(),
      );
    }
  }

  const existingChildrenByGroupId = new Map<string, TaxonomyNodeReadModel[]>();
  for (const group of existingRootNodes) {
    existingChildrenByGroupId.set(group.nodeId, await client.fetchChildNodes(group.nodeId));
  }

  const taxonomyAlreadyMatches =
    existingRootNodes.length === DATASET.taxonomy.length &&
    taxonomyMismatches(
      existingRootNodes,
      existingChildrenByGroupId,
      DATASET.taxonomy,
    ).length === 0;

  if (!resetTaxonomy && existingRootNodes.length > 0 && !taxonomyAlreadyMatches) {
    const mismatches = taxonomyMismatches(
      existingRootNodes,
      existingChildrenByGroupId,
      DATASET.taxonomy,
    );
    throw new SeedConflictError(
      `Existing expense taxonomy does not match the expected dataset: ${mismatches.join('; ')}. ` +
        'Re-run with --reset-taxonomy to remove only the existing taxonomy and reseed it. ' +
        resetGuidance(),
    );
  }

  // -------------------------------------------------------------------------
  // Apply changes
  // -------------------------------------------------------------------------

  // Taxonomy first (so a --reset-taxonomy wipe happens before any creation).
  if (resetTaxonomy && existingRootNodes.length > 0) {
    for (const group of existingRootNodes) {
      const categories = existingChildrenByGroupId.get(group.nodeId) ?? [];
      for (const category of categories) {
        await client.removeCategory(category.nodeId);
      }
      await client.removeGroup(group.nodeId);
    }
    await client.waitForEmptyTaxonomy();
    actions.push('Removed existing expense taxonomy (--reset-taxonomy)');
  }

  const shouldSeedTaxonomy = resetTaxonomy || existingRootNodes.length === 0;

  if (shouldSeedTaxonomy) {
    for (const group of DATASET.taxonomy) {
      await client.createGroup(group.name, group.description);
      const createdGroup = await client.waitForGroup(group.name);
      for (const category of group.categories) {
        await client.createCategory(createdGroup.nodeId, category);
        await client.waitForCategory(createdGroup.nodeId, category.name);
      }
      actions.push(
        `Created taxonomy group "${group.name}" with ${group.categories.length} categories`,
      );
    }
  }

  // Accounts: create missing rows, then reconcile open/closed state.
  for (const expectedAccount of DATASET.accounts) {
    if (!existingAccounts.some((account) => account.number === expectedAccount.number)) {
      await client.createAccount(expectedAccount);
      await client.waitForAccount(
        expectedAccount.number,
        (account) => account.name === expectedAccount.name,
        `account "${expectedAccount.name}" (${expectedAccount.number})`,
      );
      actions.push(
        `Opened bank account "${expectedAccount.name}" (${expectedAccount.number})`,
      );
    }
  }

  for (const expectedAccount of DATASET.accounts) {
    const currentAccount = await client.waitForAccount(
      expectedAccount.number,
      () => true,
      `account "${expectedAccount.name}" to be readable`,
    );
    const shouldBeClosed = expectedAccount.closedAt !== null;

    if (shouldBeClosed && currentAccount.closedAt === null) {
      await client.closeAccount(expectedAccount.number, expectedAccount.closedAt!);
      await client.waitForAccount(
        expectedAccount.number,
        (account) => instantEquals(account.closedAt, expectedAccount.closedAt),
        `account "${expectedAccount.name}" to be closed at ${expectedAccount.closedAt}`,
      );
      actions.push(
        `Closed bank account "${expectedAccount.name}" at ${expectedAccount.closedAt}`,
      );
    } else if (!shouldBeClosed && currentAccount.closedAt !== null) {
      await client.reopenAccount(expectedAccount.number);
      await client.waitForAccount(
        expectedAccount.number,
        (account) => account.closedAt === null,
        `account "${expectedAccount.name}" to be reopened`,
      );
      actions.push(`Reopened bank account "${expectedAccount.name}"`);
    }
  }

  // Wallets: create missing rows; existing rows were validated in preflight.
  for (const expectedWallet of DATASET.wallets) {
    if (!existingWallets.some((wallet) => wallet.currency === expectedWallet.currency)) {
      await client.createWallet(expectedWallet);
      await client.waitForWallet(
        expectedWallet.currency,
        (wallet) => wallet.name === expectedWallet.name,
        `wallet "${expectedWallet.name}" (${expectedWallet.currency})`,
      );
      actions.push(
        `Created wallet "${expectedWallet.name}" (${expectedWallet.currency})`,
      );
    }
  }

  return { actions };
}
