import { setTimeout as delay } from 'node:timers/promises';
import type { BankAccountSeed, IntervalTimeline, WalletSeed } from './dataset';

const REQUEST_TIMEOUT_MS = 15_000;
const READ_MODEL_TIMEOUT_MS = 15_000;
const READ_MODEL_POLL_INTERVAL_MS = 100;

export interface BankAccountReadModel {
  id: number;
  number: string;
  name: string;
  description: string | null;
  currency: string;
  openedAt: string;
  closedAt: string | null;
  version: number;
}

export interface WalletReadModel {
  id: number;
  walletAggregateId: string;
  name: string;
  currency: string;
  usageTimeline: IntervalTimeline | null;
  associatedCashOperationsCount: number;
  version: number;
}

export interface TaxonomyNodeReadModel {
  id: number;
  nodeId: string;
  parentNodeId: string | null;
  nodeType: 'GROUP' | 'CATEGORY';
  name: string;
  description: string | null;
  displayOrder: number;
  compulsoryCostOfLiving: boolean | null;
  applicabilityTimeline: IntervalTimeline | null;
  version: number;
}

interface PageResponse<T> {
  items: T[];
  totalItems: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

type CommandPayload = Record<string, unknown> & { jsonType: string };

function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.replace(/\/+$/, '');
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function trimBody(body: string): string {
  const singleLine = body.replace(/\s+/g, ' ').trim();
  return singleLine.length > 500 ? `${singleLine.slice(0, 500)}...` : singleLine;
}

/**
 * HTTP client for the Budget backend seed commands and read models.
 * Commands are validated against the asynchronous read model before returning.
 */
export class InventoryBackendClient {
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = normalizeBaseUrl(baseUrl);
  }

  private async request(path: string, init?: RequestInit): Promise<Response> {
    const url = `${this.baseUrl}${path}`;
    try {
      return await fetch(url, {
        ...init,
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
    } catch (error) {
      throw new Error(`Could not reach backend at ${url}: ${errorMessage(error)}`);
    }
  }

  private async getJson<T>(path: string): Promise<T> {
    const response = await this.request(path);
    if (!response.ok) {
      const body = await response.text().catch(() => '');
      throw new Error(
        `GET ${path} failed with HTTP ${response.status}${body ? `: ${trimBody(body)}` : ''}`,
      );
    }
    return (await response.json()) as T;
  }

  private async sendCommand(command: CommandPayload): Promise<void> {
    const response = await this.request('/api/commands', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(command),
    });
    if (!response.ok) {
      const body = await response.text().catch(() => '');
      throw new Error(
        `Command ${command.jsonType} was rejected with HTTP ${response.status}${body ? `: ${trimBody(body)}` : ''}`,
      );
    }
    await response.text();
  }

  private async waitFor<T>(
    loader: () => Promise<T>,
    isReady: (value: T) => boolean,
    description: string,
  ): Promise<T> {
    const deadline = Date.now() + READ_MODEL_TIMEOUT_MS;
    let lastValue: T | undefined;
    let lastError: unknown;

    while (Date.now() < deadline) {
      try {
        const value = await loader();
        lastValue = value;
        if (isReady(value)) {
          return value;
        }
      } catch (error) {
        lastError = error;
      }
      await delay(READ_MODEL_POLL_INTERVAL_MS);
    }

    const details = lastError
      ? ` Last error: ${errorMessage(lastError)}`
      : lastValue !== undefined
        ? ''
        : ' No read model response was received.';
    throw new Error(`Timed out waiting for read model: ${description}.${details}`.trim());
  }

  // -------------------------------------------------------------------------
  // Bank accounts
  // -------------------------------------------------------------------------

  async fetchAccounts(): Promise<BankAccountReadModel[]> {
    const response = await this.getJson<PageResponse<BankAccountReadModel>>(
      '/api/bank-accounts?page=0&size=1000',
    );
    return response.items;
  }

  async createAccount(account: BankAccountSeed): Promise<void> {
    await this.sendCommand({
      jsonType: 'OPEN_BANK_ACCOUNT',
      number: account.number,
      name: account.name,
      description: account.description,
      currency: account.currency,
      openedAt: account.openedAt,
    });
  }

  async waitForAccount(
    accountNumber: string,
    predicate: (account: BankAccountReadModel) => boolean,
    description: string,
  ): Promise<BankAccountReadModel> {
    return this.waitFor(
      async () => {
        const accounts = await this.fetchAccounts();
        return accounts.find((account) => account.number === accountNumber) ?? null;
      },
      (account): account is BankAccountReadModel => account !== null && predicate(account),
      description,
    ).then((account) => {
      if (!account) {
        throw new Error(`Bank account "${accountNumber}" was not found`);
      }
      return account;
    });
  }

  async closeAccount(accountNumber: string, closeInstant: string): Promise<void> {
    await this.sendCommand({
      jsonType: 'CLOSE_BANK_ACCOUNT',
      bankAccountNumber: accountNumber,
      closeInstant,
    });
  }

  async reopenAccount(accountNumber: string): Promise<void> {
    await this.sendCommand({
      jsonType: 'REOPEN_BANK_ACCOUNT',
      bankAccountNumber: accountNumber,
    });
  }

  // -------------------------------------------------------------------------
  // Wallets
  // -------------------------------------------------------------------------

  async fetchWallets(): Promise<WalletReadModel[]> {
    const response = await this.getJson<PageResponse<WalletReadModel>>(
      '/api/wallets?page=0&size=1000',
    );
    return response.items;
  }

  async createWallet(wallet: WalletSeed): Promise<void> {
    await this.sendCommand({
      jsonType: 'CREATE_WALLET',
      name: wallet.name,
      currency: wallet.currency,
      usageTimeline: wallet.usageTimeline,
    });
  }

  async waitForWallet(
    currency: string,
    predicate: (wallet: WalletReadModel) => boolean,
    description: string,
  ): Promise<WalletReadModel> {
    return this.waitFor(
      async () => {
        const wallets = await this.fetchWallets();
        return wallets.find((wallet) => wallet.currency === currency) ?? null;
      },
      (wallet): wallet is WalletReadModel => wallet !== null && predicate(wallet),
      description,
    ).then((wallet) => {
      if (!wallet) {
        throw new Error(`Wallet with currency "${currency}" was not found`);
      }
      return wallet;
    });
  }

  // -------------------------------------------------------------------------
  // Expense taxonomy
  // -------------------------------------------------------------------------

  async fetchRootNodes(): Promise<TaxonomyNodeReadModel[]> {
    return this.getJson<TaxonomyNodeReadModel[]>('/api/expense-taxonomy/nodes');
  }

  async fetchChildNodes(parentNodeId: string): Promise<TaxonomyNodeReadModel[]> {
    const params = new URLSearchParams({ parentId: parentNodeId });
    return this.getJson<TaxonomyNodeReadModel[]>(
      `/api/expense-taxonomy/nodes?${params.toString()}`,
    );
  }

  async createGroup(name: string, description: string): Promise<void> {
    await this.sendCommand({
      jsonType: 'CREATE_EXPENSE_CATEGORY_GROUP',
      groupName: name,
      groupDescription: description,
    });
  }

  async waitForGroup(groupName: string): Promise<TaxonomyNodeReadModel> {
    return this.waitFor(
      () => this.fetchRootNodes(),
      (groups) =>
        groups.some((node) => node.nodeType === 'GROUP' && node.name === groupName),
      `expense category group "${groupName}"`,
    ).then((groups) => {
      const group = groups.find(
        (node) => node.nodeType === 'GROUP' && node.name === groupName,
      );
      if (!group) {
        throw new Error(`Expense category group "${groupName}" was not found`);
      }
      return group;
    });
  }

  async createCategory(
    groupId: string,
    category: {
      name: string;
      description: string;
      compulsoryCostOfLiving: boolean;
      applicabilityTimeline: IntervalTimeline;
    },
  ): Promise<void> {
    await this.sendCommand({
      jsonType: 'ADD_EXPENSE_CATEGORY',
      expenseCategoryGroupId: groupId,
      name: category.name,
      description: category.description,
      applicabilityTimeline: category.applicabilityTimeline,
      compulsoryCostOfLiving: category.compulsoryCostOfLiving,
    });
  }

  async waitForCategory(
    groupId: string,
    categoryName: string,
  ): Promise<TaxonomyNodeReadModel> {
    return this.waitFor(
      () => this.fetchChildNodes(groupId),
      (categories) =>
        categories.some(
          (node) => node.nodeType === 'CATEGORY' && node.name === categoryName,
        ),
      `expense category "${categoryName}" in group "${groupId}"`,
    ).then((categories) => {
      const category = categories.find(
        (node) => node.nodeType === 'CATEGORY' && node.name === categoryName,
      );
      if (!category) {
        throw new Error(`Expense category "${categoryName}" was not found`);
      }
      return category;
    });
  }

  async removeCategory(categoryId: string): Promise<void> {
    await this.sendCommand({
      jsonType: 'REMOVE_EXPENSE_CATEGORY',
      expenseCategoryId: categoryId,
    });
  }

  async removeGroup(groupId: string): Promise<void> {
    await this.sendCommand({
      jsonType: 'REMOVE_EXPENSE_CATEGORY_GROUP',
      expenseCategoryGroupId: groupId,
    });
  }

  async waitForEmptyTaxonomy(): Promise<void> {
    await this.waitFor(
      () => this.fetchRootNodes(),
      (groups) => groups.length === 0,
      'expense taxonomy to be empty',
    );
  }
}
