import { execSync } from 'node:child_process';
import { writeFileSync, readFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const COMPARE_SCRIPT = join(process.cwd(), 'tools', 'compare-design-to-screen.mjs');
const ROOT = process.cwd();

function assert(condition, message) {
  if (!condition) throw new Error(`FAIL: ${message}`);
}

/**
 * Create a synthetic PNG buffer of a given size filled with a solid colour.
 */
function solidPng(width, height, r, g, b) {
  const png = new PNG({ width, height });
  for (let i = 0; i < png.data.length; i += 4) {
    png.data[i] = r;
    png.data[i + 1] = g;
    png.data[i + 2] = b;
    png.data[i + 3] = 255;
  }
  return PNG.sync.write(png);
}

// 1. Identical images produce mismatchRatio = 0
{
  const work = join(tmpdir(), 'budget-compare-test-1');
  rmSync(work, { recursive: true, force: true });
  mkdirSync(join(work, 'exports', 'approved', 'test-screen'), { recursive: true });
  mkdirSync(join(work, 'actuals', 'test-screen'), { recursive: true });

  writeFileSync(join(work, 'exports', 'approved', 'test-screen', 'test-screen-desktop.png'), solidPng(100, 100, 255, 0, 0));
  writeFileSync(join(work, 'actuals', 'test-screen', 'desktop.png'), solidPng(100, 100, 255, 0, 0));

  // Direct compare call
  const design = PNG.sync.read(readFileSync(join(work, 'exports', 'approved', 'test-screen', 'test-screen-desktop.png')));
  const actual = PNG.sync.read(readFileSync(join(work, 'actuals', 'test-screen', 'desktop.png')));
  const diff = new PNG({ width: 100, height: 100 });
  const mismatched = pixelmatch(design.data, actual.data, diff.data, 100, 100);
  assert(mismatched === 0, `identical images should have 0 mismatch, got ${mismatched}`);
  console.log('ok - identical images produce zero mismatch');

  rmSync(work, { recursive: true, force: true });
}

// 2. Different images produce non-zero mismatch
{
  const work = join(tmpdir(), 'budget-compare-test-2');
  rmSync(work, { recursive: true, force: true });
  mkdirSync(work, { recursive: true });

  writeFileSync(join(work, 'red.png'), solidPng(100, 100, 255, 0, 0));
  writeFileSync(join(work, 'blue.png'), solidPng(100, 100, 0, 0, 255));

  const design = PNG.sync.read(readFileSync(join(work, 'red.png')));
  const actual = PNG.sync.read(readFileSync(join(work, 'blue.png')));
  const diff = new PNG({ width: 100, height: 100 });
  const mismatched = pixelmatch(design.data, actual.data, diff.data, 100, 100);
  assert(mismatched > 0, `different images should have non-zero mismatch`);
  assert(mismatched === 10000, `completely different solid images should mismatch all pixels, got ${mismatched}`);
  console.log('ok - different images produce full mismatch');

  rmSync(work, { recursive: true, force: true });
}

// 3. CLI exits 0 when no design export exists (all skipped)
{
  const work = join(tmpdir(), 'budget-compare-test-3');
  rmSync(work, { recursive: true, force: true });
  mkdirSync(work, { recursive: true });

  // No design export → script should exit non-zero (all viewports skipped, but it still exits 1 because "no design")
  // Actually per script logic: missing design → results[viewport] = { ok: false } → anyDiff = true → exit 1
  // That's correct — if nothing is available, report "diff" to flag missing setup.
  let exit = 0;
  try {
    execSync(`node "${COMPARE_SCRIPT}" nonexistent-screen`, { cwd: work, encoding: 'utf8', stdio: 'pipe' });
  } catch (err) {
    exit = err.status;
  }
  assert(exit !== 0, `missing screen should exit non-zero`);
  console.log('ok - missing screen exits non-zero');

  rmSync(work, { recursive: true, force: true });
}

console.log('\nAll compare-design-to-screen tests passed.');
