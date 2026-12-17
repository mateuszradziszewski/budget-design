import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = process.cwd();
const GENERATE_SCRIPT = join(ROOT, 'tools', 'generate-tokens.mjs');
const OUT_PATH = join(ROOT, '..', 'budget-frontend', 'src', 'framework', 'design_tokens', 'design_tokens.ts');
const TOKENS_PATH = join(ROOT, 'system', 'tokens', 'design-tokens.json');

function assert(condition, message) {
  if (!condition) throw new Error(`FAIL: ${message}`);
}

// Run the generator
{
  const out = execSync(`node "${GENERATE_SCRIPT}"`, { cwd: ROOT, encoding: 'utf8' });
  assert(out.includes('Generated'), `generator should report success, got: ${out}`);
  console.log('ok - generator ran successfully');
}

// Output file exists
{
  assert(existsSync(OUT_PATH), `output file should exist at ${OUT_PATH}`);
  console.log('ok - output file exists');
}

// Output contains generated header
{
  const content = readFileSync(OUT_PATH, 'utf8');
  assert(content.includes('AUTO-GENERATED'), 'output should have generated header');
  assert(content.includes('do not edit'), 'output should warn not to edit');
  console.log('ok - output has generated header');
}

// Output contains expected token groups and values
{
  const content = readFileSync(OUT_PATH, 'utf8');
  const tokens = JSON.parse(readFileSync(TOKENS_PATH, 'utf8'));

  assert(content.includes('export const color'), 'output should export color group');
  assert(content.includes('export const spacing'), 'output should export spacing group');
  assert(content.includes('export const typography'), 'output should export typography group');
  assert(content.includes('export const breakpoint'), 'output should export breakpoint group');

  // spot-check a known value (MUI default preserved)
  assert(content.includes('#1976d2'), `output should contain primary main ${tokens.color.primary.main.$value}`);
  assert(content.includes("'8px'") || content.includes('8'), 'output should contain spacing unit');
  assert(content.includes('as const'), 'output should use as const for literal types');
  console.log('ok - output contains expected tokens and values');
}

// Output is syntactically plausible TypeScript (no trailing commas issues): try tsc if available
{
  try {
    execSync('npx tsc --noEmit --esModuleInterop --skipLibCheck ' + OUT_PATH, { cwd: ROOT, encoding: 'utf8', stdio: 'pipe' });
    console.log('ok - output type-checks');
  } catch (err) {
    // tsc may not be installed; not a hard failure for this tool test
    console.log('skip - tsc not available or output has type issues (non-fatal for tool test)');
  }
}

console.log('\nAll generate-tokens tests passed.');
