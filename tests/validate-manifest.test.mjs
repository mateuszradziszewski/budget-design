import { execSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync, rmSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const VALIDATE_SCRIPT = join(process.cwd(), 'tools', 'validate-manifest.mjs');

const VALID_MANIFEST = {
  version: '1.0.0',
  screens: [
    {
      id: 'expense-taxonomy',
      name: 'Expense Taxonomy',
      route: '/expense-taxonomy',
      designReference: null,
      state: 'DRAFT',
      approvedBy: null,
      approvedAt: null,
      version: null,
      viewports: ['desktop', 'tablet', 'mobile'],
      testFiles: ['expense-taxonomy/hierarchy-display.spec.ts'],
      exports: { desktop: null, tablet: null, mobile: null }
    }
  ]
};

function runValidate(manifest) {
  const dir = mkdtempSync(join(tmpdir(), 'budget-design-test-'));
  mkdirSync(join(dir, 'schema'), { recursive: true });
  // copy schema from repo
  const schema = readFileSync(join(process.cwd(), 'schema', 'design-manifest.schema.json'), 'utf8');
  writeFileSync(join(dir, 'schema', 'design-manifest.schema.json'), schema);
  writeFileSync(join(dir, 'manifest.json'), JSON.stringify(manifest, null, 2));
  try {
    const out = execSync(`node "${VALIDATE_SCRIPT}"`, { cwd: dir, encoding: 'utf8' });
    return { ok: true, stdout: out, stderr: '' };
  } catch (err) {
    return { ok: false, stdout: err.stdout || '', stderr: err.stderr || '' };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(`FAIL: ${message}`);
}

// 1. Valid manifest passes
{
  const res = runValidate(VALID_MANIFEST);
  assert(res.ok, `valid manifest should pass, got: ${res.stderr}`);
  assert(res.stdout.includes('passed'), `valid manifest should report pass, got: ${res.stdout}`);
  console.log('ok - valid manifest passes');
}

// 2. Duplicate screen id fails
{
  const bad = JSON.parse(JSON.stringify(VALID_MANIFEST));
  bad.screens.push({ ...bad.screens[0] }); // duplicate id
  const res = runValidate(bad);
  assert(!res.ok, 'duplicate screen id should fail');
  assert(res.stderr.includes('duplicate screen id'), `should mention duplicate screen id, got: ${res.stderr}`);
  console.log('ok - duplicate screen id rejected');
}

// 3. Invalid state fails
{
  const bad = JSON.parse(JSON.stringify(VALID_MANIFEST));
  bad.screens[0].state = 'NOT_A_STATE';
  const res = runValidate(bad);
  assert(!res.ok, 'invalid state should fail');
  console.log('ok - invalid state rejected');
}

// 4. APPROVED without approvedBy/approvedAt fails
{
  const bad = JSON.parse(JSON.stringify(VALID_MANIFEST));
  bad.screens[0].state = 'APPROVED';
  const res = runValidate(bad);
  assert(!res.ok, 'APPROVED without approval metadata should fail');
  assert(res.stderr.includes('approvedBy') || res.stderr.includes('approvedAt'), `should require approval metadata, got: ${res.stderr}`);
  console.log('ok - APPROVED requires approval metadata');
}

// 5. APPROVED with approval metadata passes
{
  const good = JSON.parse(JSON.stringify(VALID_MANIFEST));
  good.screens[0].state = 'APPROVED';
  good.screens[0].approvedBy = 'ux-owner';
  good.screens[0].approvedAt = '2026-12-16T10:00:00Z';
  const res = runValidate(good);
  assert(res.ok, `APPROVED with metadata should pass, got: ${res.stderr}`);
  console.log('ok - APPROVED with approval metadata passes');
}

console.log('\nAll validate-manifest tests passed.');
