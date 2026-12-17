import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const MANIFEST_PATH = join(ROOT, 'manifest.json');
const SCHEMA_PATH = join(ROOT, 'schema', 'design-manifest.schema.json');
const ROUTES_FILE = join(ROOT, '..', 'budget-frontend', 'src', 'application', 'routes.tsx');
const E2E_TESTS_DIR = join(ROOT, '..', 'budget-e2e', 'tests');
const APPROVED_EXPORTS_DIR = join(ROOT, 'exports', 'approved');

const errors = [];
let warnings = 0;

function error(msg) {
  errors.push(msg);
}
function warn(msg) {
  warnings += 1;
  process.stderr.write(`warn: ${msg}\n`);
}

// ---------------------------------------------------------------------------
// Minimal JSON Schema subset validator (draft-07 features we actually use)
// ---------------------------------------------------------------------------

function loadJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (err) {
    error(`Cannot read/parse JSON at ${path}: ${err.message}`);
    return null;
  }
}

function validateInstance(schema, instance, path) {
  // type
  if (schema.type) {
    const expected = Array.isArray(schema.type) ? schema.type : [schema.type];
    const ok = expected.some((t) => {
      if (t === 'string') return typeof instance === 'string';
      if (t === 'number') return typeof instance === 'number';
      if (t === 'integer') return Number.isInteger(instance);
      if (t === 'boolean') return typeof instance === 'boolean';
      if (t === 'array') return Array.isArray(instance);
      if (t === 'object') return instance !== null && !Array.isArray(instance) && typeof instance === 'object';
      if (t === 'null') return instance === null;
      return true;
    });
    if (!ok) {
      error(`${path}: expected type ${JSON.stringify(expected)}, got ${JSON.stringify(instance)}`);
      return;
    }
  }

  // enum
  if (schema.enum && !schema.enum.includes(instance)) {
    error(`${path}: value ${JSON.stringify(instance)} not in ${JSON.stringify(schema.enum)}`);
  }

  // const
  if (schema.const !== undefined && instance !== schema.const) {
    error(`${path}: expected ${JSON.stringify(schema.const)}, got ${JSON.stringify(instance)}`);
  }

  // pattern
  if (schema.pattern && typeof instance === 'string') {
    try {
      if (!new RegExp(schema.pattern).test(instance)) {
        error(`${path}: "${instance}" does not match pattern ${schema.pattern}`);
      }
    } catch (err) {
      error(`${path}: invalid pattern ${schema.pattern}`);
    }
  }

  // minLength / minItems
  if (schema.minLength !== undefined && typeof instance === 'string' && instance.length < schema.minLength) {
    error(`${path}: string length ${instance.length} < minLength ${schema.minLength}`);
  }
  if (schema.minItems !== undefined && Array.isArray(instance) && instance.length < schema.minItems) {
    error(`${path}: array length ${instance.length} < minItems ${schema.minItems}`);
  }

  // required (objects)
  if (schema.required && typeof instance === 'object' && instance !== null && !Array.isArray(instance)) {
    for (const req of schema.required) {
      if (!(req in instance)) {
        error(`${path}: required property "${req}" missing`);
      }
    }
  }

  // additionalProperties: false
  if (schema.additionalProperties === false && typeof instance === 'object' && instance !== null && !Array.isArray(instance)) {
    const allowed = Object.keys(schema.properties || {});
    for (const key of Object.keys(instance)) {
      if (!allowed.includes(key)) {
        error(`${path}.${key}: additional property not allowed`);
      }
    }
  }

  // properties
  if (schema.properties && typeof instance === 'object' && instance !== null && !Array.isArray(instance)) {
    for (const [key, subSchema] of Object.entries(schema.properties)) {
      if (key in instance) {
        validateInstance(subSchema, instance[key], `${path}.${key}`);
      }
    }
  }

  // items (arrays)
  if (schema.items && Array.isArray(instance)) {
    instance.forEach((item, i) => validateInstance(schema.items, item, `${path}[${i}]`));
  }

  // if / then
  if (schema.if && typeof instance === 'object' && instance !== null && !Array.isArray(instance)) {
    const ifErrors = [];
    const capture = errors.length;
    validateInstance(schema.if, instance, path);
    const ifMatched = errors.length === capture; // no new errors => condition holds
    errors.length = capture; // rollback condition-check errors
    if (ifMatched && schema.then) {
      validateInstance(schema.then, instance, path);
    }
  }
}

// ---------------------------------------------------------------------------
// Cross-file business rules
// ---------------------------------------------------------------------------

function readRoutes() {
  if (!existsSync(ROUTES_FILE)) {
    warn(`routes file not found: ${ROUTES_FILE}`);
    return new Set();
  }
  const text = readFileSync(ROUTES_FILE, 'utf8');
  const routes = new Set();
  // crude but robust enough: capture `path: '/...'` literals
  for (const m of text.matchAll(/path:\s*['"]([^'"]+)['"]/g)) {
    routes.add(m[1]);
  }
  return routes;
}

function listTestFiles() {
  if (!existsSync(E2E_TESTS_DIR)) {
    warn(`e2e tests dir not found: ${E2E_TESTS_DIR}`);
    return new Set();
  }
  const files = new Set();
  (function walk(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.spec.ts')) files.add(entry.name.replace(/\.spec\.ts$/, ''));
    }
  })(E2E_TESTS_DIR);
  return files;
}

function listApprovedExports() {
  if (!existsSync(APPROVED_EXPORTS_DIR)) return new Set();
  const files = new Set();
  for (const screenDir of readdirSync(APPROVED_EXPORTS_DIR, { withFileTypes: true })) {
    if (!screenDir.isDirectory()) continue;
    for (const f of readdirSync(join(APPROVED_EXPORTS_DIR, screenDir.name))) {
      if (f.endsWith('.png')) files.add(`${screenDir.name}/${f}`);
    }
  }
  return files;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

const manifest = loadJson(MANIFEST_PATH);
const schema = loadJson(SCHEMA_PATH);

if (!manifest || !schema) process.exit(1);

validateInstance(schema, manifest, 'manifest');

// version
if (!/^\d+\.\d+\.\d+$/.test(manifest.version || '')) {
  error('manifest.version must be semver (e.g. 1.0.0)');
}

const routeSet = readRoutes();
const testFileSet = listTestFiles();
const exportSet = listApprovedExports();
const screenIds = new Set();

// unique screen ids
for (const screen of manifest.screens) {
  if (screenIds.has(screen.id)) {
    error(`screens: duplicate screen id "${screen.id}"`);
  }
  screenIds.add(screen.id);

  // route must exist in routes.tsx (unless it is the shell "/")
  if (screen.route && !routeSet.has(screen.route)) {
    warn(`screens[${screen.id}]: route "${screen.route}" not found in routes.tsx`);
  }

  // test files must exist
  for (const tf of screen.testFiles || []) {
    const base = tf.replace(/\.spec\.ts$/, '');
    if (!testFileSet.has(base)) {
      warn(`screens[${screen.id}]: test file "${tf}" not found in ${E2E_TESTS_DIR}`);
    }
  }

  // APPROVED requires approval metadata (schema enforces too, but double-check message)
  if (screen.state === 'APPROVED' || screen.state === 'IMPLEMENTED') {
    if (!screen.approvedBy) {
      error(`screens[${screen.id}]: state "${screen.state}" requires approvedBy`);
    }
    if (!screen.approvedAt) {
      error(`screens[${screen.id}]: state "${screen.state}" requires approvedAt`);
    }
  }

  // exported paths must exist on disk when non-null
  for (const [vp, p] of Object.entries(screen.exports || {})) {
    if (p && !exportSet.has(p)) {
      warn(`screens[${screen.id}]: export "${p}" referenced but not found in exports/approved/`);
    }
  }
}

// allowed transitions (lightweight: previous state unknown from file alone, so only
// flag APPROVED without approval metadata which is already covered above)

if (errors.length > 0) {
  process.stderr.write(`\n✗ Manifest validation FAILED — ${errors.length} error(s):\n`);
  for (const e of errors) process.stderr.write(`  - ${e}\n`);
  if (warnings > 0) process.stderr.write(`\n${warnings} warning(s) shown above.\n`);
  process.exit(1);
}

process.stdout.write(`✓ Manifest validation passed (${manifest.screens.length} screens, version ${manifest.version}).\n`);
if (warnings > 0) process.stdout.write(`${warnings} warning(s) — review before committing.\n`);
