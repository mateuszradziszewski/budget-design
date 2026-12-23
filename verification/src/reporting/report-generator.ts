import type { VerificationCheck } from './types.js';

export interface VerificationReport {
  startedAt: string;
  scope: string;
  viewport: string;
  checks: VerificationCheck[];
}

export function createReport(
  scope: string,
  viewport: string,
  checks: VerificationCheck[]
): VerificationReport {
  return {
    startedAt: new Date().toISOString(),
    scope,
    viewport,
    checks
  };
}
