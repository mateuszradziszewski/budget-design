/**
 * Realistic, deterministic dataset used to populate inventory screenshots.
 *
 * Dates are chosen relative to the frozen browser clock
 * (2026-12-16T10:00:00.000Z) so open/closed and in-use/not-in-use indicators
 * are stable between capture runs. Bank account numbers are checksum-valid
 * Polish IBANs in the format accepted by the application.
 */

export type CurrencyCode = 'PLN' | 'USD' | 'EUR';

export interface Interval {
  startInstant: string | null;
  endInstant: string | null;
}

export interface IntervalTimeline {
  intervals: Interval[];
}

export interface BankAccountSeed {
  number: string;
  name: string;
  description: string;
  currency: CurrencyCode;
  openedAt: string;
  closedAt: string | null;
}

export interface WalletSeed {
  name: string;
  currency: CurrencyCode;
  usageTimeline: IntervalTimeline;
}

export interface ExpenseCategorySeed {
  name: string;
  description: string;
  compulsoryCostOfLiving: boolean;
  applicabilityTimeline: IntervalTimeline;
}

export interface ExpenseCategoryGroupSeed {
  name: string;
  description: string;
  categories: ExpenseCategorySeed[];
}

export interface InventoryDataset {
  accounts: BankAccountSeed[];
  wallets: WalletSeed[];
  taxonomy: ExpenseCategoryGroupSeed[];
}

const openFrom2025: IntervalTimeline = {
  intervals: [{ startInstant: '2025-01-01T00:00:00Z', endInstant: null }],
};

function openTimeline(startInstant: string): IntervalTimeline {
  return {
    intervals: [{ startInstant, endInstant: null }],
  };
}

export const DATASET: InventoryDataset = {
  accounts: [
    {
      number: 'PL11 1090 1000 0000 0123 4567 8901',
      name: 'Business Checking',
      description: 'Operating account for freelance income',
      currency: 'PLN',
      openedAt: '2024-03-01T09:00:00Z',
      closedAt: null,
    },
    {
      number: 'PL69 1020 1000 0000 0234 5678 9012',
      name: 'European Savings',
      description: 'Savings set aside for travel',
      currency: 'EUR',
      openedAt: '2025-04-01T09:00:00Z',
      closedAt: null,
    },
    {
      number: 'PL61 1090 1014 0000 0712 1981 2874',
      name: 'Everyday Checking',
      description: 'Everyday spending account',
      currency: 'PLN',
      openedAt: '2025-01-15T09:00:00Z',
      closedAt: null,
    },
    {
      number: 'PL42 1050 1000 0000 0456 7890 1234',
      name: 'Household Joint',
      description: 'Shared household expenses',
      currency: 'PLN',
      openedAt: '2023-09-01T09:00:00Z',
      closedAt: null,
    },
    {
      number: 'PL10 1240 1000 0000 0567 8901 2345',
      name: 'Old Student Account',
      description: 'Former student account, closed after graduation',
      currency: 'PLN',
      openedAt: '2019-10-01T09:00:00Z',
      closedAt: '2025-06-30T16:00:00Z',
    },
    {
      number: 'PL72 1140 1000 0000 0345 6789 0123',
      name: 'US Dollar Savings',
      description: 'Dollars set aside for trips',
      currency: 'USD',
      openedAt: '2025-06-01T09:00:00Z',
      closedAt: null,
    },
  ],
  wallets: [
    {
      name: 'Everyday Wallet',
      currency: 'PLN',
      usageTimeline: {
        intervals: [{ startInstant: '2026-01-01T00:00:00Z', endInstant: '2026-12-31T23:59:59Z' }],
      },
    },
    {
      name: 'Savings Pot',
      currency: 'USD',
      usageTimeline: {
        intervals: [{ startInstant: '2026-11-01T00:00:00Z', endInstant: '2027-10-31T23:59:59Z' }],
      },
    },
    {
      name: 'Travel Fund',
      currency: 'EUR',
      usageTimeline: {
        intervals: [{ startInstant: '2025-06-01T00:00:00Z', endInstant: '2025-09-30T23:59:59Z' }],
      },
    },
  ],
  taxonomy: [
    {
      name: 'Housing',
      description: 'Rent, utilities and home maintenance',
      categories: [
        {
          name: 'Rent',
          description: 'Monthly apartment rent',
          compulsoryCostOfLiving: true,
          applicabilityTimeline: openFrom2025,
        },
        {
          name: 'Utilities',
          description: 'Electricity, water, heating and internet',
          compulsoryCostOfLiving: true,
          applicabilityTimeline: openTimeline('2025-01-01T00:00:00Z'),
        },
        {
          name: 'Home Insurance',
          description: 'Home and contents insurance premiums',
          compulsoryCostOfLiving: false,
          applicabilityTimeline: openTimeline('2025-02-01T00:00:00Z'),
        },
      ],
    },
    {
      name: 'Food & Dining',
      description: 'Groceries, dining out and everyday food',
      categories: [
        {
          name: 'Groceries',
          description: 'Weekly grocery shopping and household supplies',
          compulsoryCostOfLiving: true,
          applicabilityTimeline: {
            intervals: [{ startInstant: '2025-01-01T00:00:00Z', endInstant: '2026-12-31T23:59:59Z' }],
          },
        },
        {
          name: 'Dining Out',
          description: 'Restaurants, cafes and takeaway meals',
          compulsoryCostOfLiving: false,
          applicabilityTimeline: openTimeline('2025-01-01T00:00:00Z'),
        },
        {
          name: 'Coffee & Snacks',
          description: 'Coffee, bakery items and small snacks',
          compulsoryCostOfLiving: false,
          applicabilityTimeline: openTimeline('2025-03-01T00:00:00Z'),
        },
      ],
    },
    {
      name: 'Transport',
      description: 'Commuting, fuel and vehicle costs',
      categories: [
        {
          name: 'Public Transport',
          description: 'Monthly transit pass and single tickets',
          compulsoryCostOfLiving: true,
          applicabilityTimeline: openTimeline('2025-01-01T00:00:00Z'),
        },
        {
          name: 'Fuel',
          description: 'Petrol and diesel for the family car',
          compulsoryCostOfLiving: false,
          applicabilityTimeline: openTimeline('2025-01-01T00:00:00Z'),
        },
        {
          name: 'Parking',
          description: 'Street parking, garages and parking permits',
          compulsoryCostOfLiving: false,
          applicabilityTimeline: openTimeline('2025-01-01T00:00:00Z'),
        },
      ],
    },
    {
      name: 'Health & Fitness',
      description: 'Medical care, pharmacy and fitness',
      categories: [
        {
          name: 'Pharmacy',
          description: 'Prescriptions and over-the-counter medicine',
          compulsoryCostOfLiving: true,
          applicabilityTimeline: openTimeline('2025-01-01T00:00:00Z'),
        },
        {
          name: 'Gym Membership',
          description: 'Monthly gym and fitness class membership',
          compulsoryCostOfLiving: false,
          applicabilityTimeline: openTimeline('2025-01-01T00:00:00Z'),
        },
      ],
    },
    {
      name: 'Entertainment',
      description: 'Leisure, subscriptions and hobbies',
      categories: [
        {
          name: 'Streaming Subscriptions',
          description: 'Video and music streaming services',
          compulsoryCostOfLiving: false,
          applicabilityTimeline: openTimeline('2025-01-01T00:00:00Z'),
        },
        {
          name: 'Cinema & Events',
          description: 'Cinema tickets, concerts and live events',
          compulsoryCostOfLiving: false,
          applicabilityTimeline: openTimeline('2025-01-01T00:00:00Z'),
        },
      ],
    },
  ],
};

export const FEATURED_ACCOUNT_NAME = 'Everyday Checking';
export const FEATURED_WALLET_NAME = 'Everyday Wallet';
export const FEATURED_TAXONOMY_GROUP_NAME = 'Food & Dining';
export const FEATURED_TAXONOMY_CATEGORY_NAME = 'Groceries';
