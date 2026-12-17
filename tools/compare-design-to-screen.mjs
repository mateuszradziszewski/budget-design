/**
 * Compare an approved Penpot design export with a browser screenshot.
 *
 * Usage: node tools/compare-design-to-screen.mjs <screen-id> [viewport]
 *
 * Locates:
 *   - Approved design export: exports/approved/<screen-id>/<viewport>.png
 *   - Actual browser screenshot: looks in tests/visual/__screenshots__/<screen-id>/<viewport>.png
 *     (the Playwright visual baseline) OR in test-results/visual/ (Playwright output).
 *
 * Produces:
 *   - reports/compare/<screen-id>/<viewport>.png   (diff image)
 *   - reports/compare/<screen-id>/<viewport>.report.json  (JSON summary)
 *
 * Dependencies: pixelmatch, pngjs (install once with `npm install` in budget-design/).
 *
 * Limitations:
 *   - Browser screenshots may include browser chrome or differ in scale from the design export.
 *     This script does NOT attempt to crop or align automatically; call it with matched images
 *     of the same pixel dimensions.
 *   - The comparison is pixel-based only; semantic classification is done by the Visual
 *     Verification Agent consuming the JSON report.
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const ROOT = process.cwd();
const APPROVED_DESIGN_DIR = join(ROOT, 'exports', 'approved');
const PROPOSED_DESIGN_DIR = join(ROOT, 'exports', 'proposed');
const E2E_DIR = join(ROOT, '..', 'budget-e2e');
const REPORTS_DIR = join(ROOT, 'reports', 'compare');

/**
 * Resolve the design export for a screen.
 *
 * An approved screen is compared against exports/approved/. A screen that is
 * still in review is compared against exports/proposed/, falling back to the
 * approved export when no proposal exists.
 */
function findDesign(screenId, viewport, state) {
  const file = join(screenId, `${screenId}-${viewport}.png`);
  const approved = join(APPROVED_DESIGN_DIR, file);
  if (state === 'APPROVED' || state === 'IMPLEMENTED') {
    return existsSync(approved) ? approved : null;
  }
  const proposed = join(PROPOSED_DESIGN_DIR, file);
  if (existsSync(proposed)) return proposed;
  return existsSync(approved) ? approved : null;
}

function loadPng(path) {
  return PNG.sync.read(readFileSync(path));
}

function savePng(path, png) {
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(path, PNG.sync.write(png));
}

function findActual(screenId, viewport) {
  // Playwright baselines
  const baselineDir = join(E2E_DIR, 'tests', 'visual', '__screenshots__', screenId, viewport);
  // Playwright outputs (per-project)
  const testResultsDir = join(E2E_DIR, 'test-results', 'visual');

  // Try baseline first
  if (existsSync(baselineDir)) {
    for (const f of readdirSync(baselineDir)) {
      if (f.endsWith('.png')) return join(baselineDir, f);
    }
  }

  // Try test results
  if (existsSync(testResultsDir)) {
    for (const subdir of readdirSync(testResultsDir, { withFileTypes: true })) {
      if (!subdir.isDirectory()) continue;
      const shotDir = join(testResultsDir, subdir.name, 'tests', 'visual', 'screenshots', screenId, viewport);
      if (existsSync(shotDir)) {
        for (const f of readdirSync(shotDir)) {
          if (f.endsWith('.png')) return join(shotDir, f);
        }
      }
    }
  }

  return null;
}

function compare(designPath, actualPath, outputPath, threshold = 0.1) {
  const design = loadPng(designPath);
  const actual = loadPng(actualPath);

  // Require same dimensions for pixel-level comparison
  if (design.width !== actual.width || design.height !== actual.height) {
    return {
      ok: false,
      error: `Dimension mismatch: design ${design.width}x${design.height} vs actual ${actual.width}x${actual.height}`,
    };
  }

  const diff = new PNG({ width: design.width, height: design.height });
  const mismatchedPixels = pixelmatch(
    design.data,
    actual.data,
    diff.data,
    design.width,
    design.height,
    { threshold }
  );

  const totalPixels = design.width * design.height;
  const mismatchRatio = mismatchedPixels / totalPixels;

  savePng(outputPath, diff);

  return {
    ok: mismatchRatio < 0.01,
    designPath,
    actualPath,
    diffPath: outputPath,
    width: design.width,
    height: design.height,
    totalPixels,
    mismatchedPixels,
    mismatchRatio: Number(mismatchRatio.toFixed(6)),
    threshold,
  };
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

const [screenId, viewportArg] = process.argv.slice(2);
if (!screenId) {
  console.error('Usage: node tools/compare-design-to-screen.mjs <screen-id> [viewport]');
  process.exit(1);
}

const viewports = viewportArg ? [viewportArg] : ['desktop', 'tablet', 'mobile'];
const reportDir = join(REPORTS_DIR, screenId);
mkdirSync(reportDir, { recursive: true });

const results = {};

// The manifest state decides which export directory is authoritative.
let screenState = null;
const manifestPath = join(ROOT, 'manifest.json');
if (existsSync(manifestPath)) {
  try {
    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
    screenState = manifest.screens?.find(s => s.id === screenId)?.state ?? null;
  } catch {
    // fall through with an unknown state
  }
}

for (const viewport of viewports) {
  const designPath = findDesign(screenId, viewport, screenState);
  if (!designPath) {
    results[viewport] = { ok: false, error: `No design export for ${screenId}/${viewport}` };
    console.warn(`  ${viewport}: no design export — skipping`);
    continue;
  }

  const actualPath = findActual(screenId, viewport);
  if (!actualPath) {
    results[viewport] = { ok: false, error: `No browser screenshot found for ${screenId}/${viewport}` };
    console.warn(`  ${viewport}: no browser screenshot — skipping`);
    continue;
  }

  const diffPath = join(reportDir, `${viewport}.diff.png`);
  try {
    const result = compare(designPath, actualPath, diffPath);
    results[viewport] = result;
    if (result.ok) {
      console.log(`  ${viewport}: MATCH (mismatch ${((result.mismatchRatio ?? 0) * 100).toFixed(2)}%)`);
    } else if (result.error) {
      console.log(`  ${viewport}: ERROR — ${result.error}`);
    } else {
      console.log(`  ${viewport}: DIFF (mismatch ${((result.mismatchRatio ?? 0) * 100).toFixed(2)}%)`);
    }
  } catch (err) {
    results[viewport] = { ok: false, error: err.message };
    console.error(`  ${viewport}: ${err.message}`);
  }
}

writeFileSync(join(reportDir, 'summary.json'), JSON.stringify({ screenId, results }, null, 2));
console.log(`\nReport written to ${reportDir}/summary.json`);

const anyDiff = Object.values(results).some((r) => !r.ok || (r.mismatchRatio ?? 0) >= 0.01);
process.exit(anyDiff ? 1 : 0);
