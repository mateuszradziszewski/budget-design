export interface VerificationConfig {
  /** Base URL of an application that has already been started. */
  baseUrl: string;
  /** Global geometry tolerance in CSS pixels. */
  geometryTolerance: 2;
  /** Maximum acceptable screenshot difference ratio. */
  maxDiffPixelRatio: 0.01;
}

export const verificationConfig: VerificationConfig = {
  baseUrl: process.env.UX_APP_URL ?? 'http://localhost:5173',
  geometryTolerance: 2,
  maxDiffPixelRatio: 0.01
};
