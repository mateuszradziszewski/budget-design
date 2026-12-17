import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

const ROOT = process.cwd();
const TOKENS_PATH = join(ROOT, 'system', 'tokens', 'design-tokens.json');
const OUT_PATH = join(ROOT, '..', 'budget-frontend', 'src', 'framework', 'design_tokens', 'design_tokens.ts');

// Known token groups (order preserved in output). Top-level metadata keys
// ($schema, designSystem, version, description) are intentionally excluded.
const TOKEN_GROUPS = [
  'color',
  'spacing',
  'border',
  'radius',
  'typography',
  'breakpoint',
  'elevation',
  'transition',
];

function loadJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

function tsLiteral(value, depth = 0) {
  const indent = '  '.repeat(depth);
  const childIndent = '  '.repeat(depth + 1);

  if (value === null) return 'null';
  if (typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number') return String(value);
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (Array.isArray(value)) {
    if (value.length === 0) return '[]';
    const items = value.map((v) => `${childIndent}${tsLiteral(v, depth + 1)}`).join(',\n');
    return `[\n${items}\n${indent}]`;
  }
  if (typeof value === 'object') {
    const keys = Object.keys(value);
    if (keys.length === 0) return '{}';
    const entries = keys
      .map((k) => {
        const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
        return `${childIndent}${safeKey}: ${tsLiteral(value[k], depth + 1)}`;
      })
      .join(',\n');
    return `{\n${entries}\n${indent}}`;
  }
  return JSON.stringify(value);
}

/**
 * Walk a token group object and emit [camelCaseLeafName, value] pairs.
 * Leaf tokens { $type, $value } emit $value; nested objects recurse.
 * `withinPath` is the dotted key chain inside the group (used for leaf names).
 */
function collect(node, withinPath, out) {
  for (const [key, value] of Object.entries(node)) {
    const path = withinPath ? `${withinPath}.${key}` : key;

    // Leaf token: { $type, $value }
    if (
      value &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      value.$value !== undefined
    ) {
      out.push([toCamelLeaf(path), value.$value]);
      continue;
    }

    // Nested group: recurse.
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      collect(value, path, out);
      continue;
    }

    // Primitive or array leaf: emit as-is.
    out.push([toCamelLeaf(path), value]);
  }
}

/** Convert a dotted path like "color.primary.main" to "primaryMain" (drops group prefix). */
function toCamelLeaf(dottedPath) {
  const parts = dottedPath.split('.');
  parts.shift(); // drop the group name (first segment)
  return parts
    .map((part, i) => {
      if (part === '') return part;
      return i === 0 ? part.toLowerCase() : part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join('');
}

const tokens = loadJson(TOKENS_PATH);

const header = `// AUTO-GENERATED from budget-design/system/tokens/design-tokens.json — do not edit.
// Regenerate: cd budget-design && npm run generate:tokens
// Source of truth: budget-design/system/tokens/design-tokens.json
`;

let body = '';
let count = 0;

for (const groupName of TOKEN_GROUPS) {
  if (!(groupName in tokens)) continue;
  const value = tokens[groupName];
  const jsName = groupName; // lowercase to match MUI theme convention (palette, typography, spacing)

  // Array-valued groups (elevation, transition.duration, transition.easing) emit directly.
  if (Array.isArray(value)) {
    body += `export const ${jsName} = ${tsLiteral(value)} as const;\n\n`;
    count += value.length;
    continue;
  }

  const entries = [];
  collect(value, groupName, entries);
  body += `export const ${jsName} = {\n`;
  for (const [leafName, val] of entries) {
    body += `  ${leafName}: ${tsLiteral(val)},\n`;
    count += 1;
  }
  body += `} as const;\n\n`;
}

const out = header + body;

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, out, 'utf8');

console.log(`✓ Generated ${count} tokens across ${Object.keys(tokens).filter((g) => TOKEN_GROUPS.includes(g)).length} groups → ${OUT_PATH}`);
