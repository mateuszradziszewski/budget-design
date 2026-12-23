export type CheckStatus = 'PASSED' | 'FAILED' | 'NOT_VERIFIABLE';

export interface VerificationCheck {
  uxId?: string;
  category: 'geometry' | 'style' | 'screenshot';
  property?: string;
  status: CheckStatus;
  expected?: unknown;
  actual?: unknown;
  difference?: unknown;
  evidence?: string[];
  reason?: string;
}
