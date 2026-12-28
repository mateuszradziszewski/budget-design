import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { captureScreens } from './capture';
import { CAPTURE_TARGETS, SCREENS, VIEWPORTS, type ViewportName } from './manifest';
import { InventoryBackendClient } from './seed/backend';
import { ensureInventoryDataset } from './seed/ensure';

const TOOL_DESCRIPTION = 'Capture realistic, seeded inventory screenshots for the Budget UX design repository.';

const HELP = `${TOOL_DESCRIPTION}

Usage:
  npm run capture -- [options]

Options:
  --screen <id>          Capture all documented states of a screen (repeatable or comma-separated).
                         Available: ${SCREENS.map((screen) => screen.id).join(', ')}
  --state <slug>         Capture only the selected state slug (repeatable or comma-separated).
                         Use "default" for the default state.
                         Available: ${Array.from(new Set(CAPTURE_TARGETS.map((target) => target.stateSlug || 'default'))).join(', ')}
  --viewport <name>      Capture only this viewport (repeatable or comma-separated).
                         Available: ${VIEWPORTS.map((viewport) => viewport.name).join(', ')}
  --out <dir>            Stage captures under <dir> instead of overwriting inventory/.
  --reset-taxonomy       Remove existing expense taxonomy before reseeding it.
  --frontend-url <url>   Frontend URL (default: BASE_URL or http://localhost:5173).
  --backend-url <url>    Backend URL (default: BACKEND_URL or http://localhost:8080).
  -h, --help             Show this help.

The application must already be running. This tool seeds realistic data into the
connected backend, never starts/stops the stack and never wipes databases.

Examples:
  npm run capture
  npm run capture -- --screen accounts-list --viewport desktop
  npm run capture -- --state default,loading --out ./capture-staging
  npm run capture -- --screen accounts-settings --state confirmation-dialog-open
  npm run capture -- --reset-taxonomy
`;

function normalizeBaseUrl(url: string): string {
  return url.replace(/\/+$/, '');
}

function splitList(values: string[] | undefined): string[] {
  return (values ?? [])
    .flatMap((value) => value.split(','))
    .map((value) => value.trim())
    .filter((value) => value.length > 0);
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

async function checkService(
  label: string,
  url: string,
  timeoutMs = 5000,
): Promise<void> {
  let response: Response;
  try {
    response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  } catch (error) {
    throw new Error(
      `${label} is not reachable at ${url}: ${errorMessage(error)}. Start the Budget stack before capturing.`,
    );
  }
  if (!response.ok) {
    throw new Error(
      `${label} responded with HTTP ${response.status} at ${url}. Start the Budget stack before capturing.`,
    );
  }
  await response.text().catch(() => '');
}

async function main(): Promise<void> {
  const { values } = parseArgs({
    options: {
      screen: { type: 'string', multiple: true },
      state: { type: 'string', multiple: true },
      viewport: { type: 'string', multiple: true },
      out: { type: 'string' },
      'reset-taxonomy': { type: 'boolean', default: false },
      'frontend-url': { type: 'string' },
      'backend-url': { type: 'string' },
      help: { type: 'boolean', short: 'h', default: false },
    },
    strict: true,
    allowPositionals: false,
  });

  if (values.help) {
    console.log(HELP);
    return;
  }

  const frontendUrl = normalizeBaseUrl(
    values['frontend-url'] ?? process.env.BASE_URL ?? 'http://localhost:5173',
  );
  const backendUrl = normalizeBaseUrl(
    values['backend-url'] ?? process.env.BACKEND_URL ?? 'http://localhost:8080',
  );

  const requestedScreens = splitList(values.screen);
  const availableScreenIds = SCREENS.map((screen) => screen.id);
  for (const screenId of requestedScreens) {
    if (!availableScreenIds.includes(screenId)) {
      throw new Error(
        `Unknown screen "${screenId}". Available screens: ${availableScreenIds.join(', ')}`,
      );
    }
  }

  const requestedStates = splitList(values.state).map((slug) =>
    slug === 'default' ? '' : slug,
  );
  const availableStateSlugs = Array.from(
    new Set(CAPTURE_TARGETS.map((target) => target.stateSlug || 'default')),
  );
  for (const stateSlug of requestedStates) {
    if (!availableStateSlugs.includes(stateSlug || 'default')) {
      throw new Error(
        `Unknown state "${stateSlug || 'default'}". Available states: ${availableStateSlugs.join(', ')}`,
      );
    }
  }

  const selectedScreenIds = new Set(requestedScreens);
  const selectedStateSlugs = new Set(requestedStates);
  const targets = CAPTURE_TARGETS.filter(
    (target) =>
      (selectedScreenIds.size === 0 || selectedScreenIds.has(target.screenId)) &&
      (selectedStateSlugs.size === 0 || selectedStateSlugs.has(target.stateSlug)),
  );
  if (targets.length === 0) {
    throw new Error('No documented states match the selected --screen and --state filters.');
  }

  const requestedViewports = splitList(values.viewport);
  const availableViewportNames = VIEWPORTS.map((viewport) => viewport.name);
  for (const viewportName of requestedViewports) {
    if (!availableViewportNames.includes(viewportName as ViewportName)) {
      throw new Error(
        `Unknown viewport "${viewportName}". Available viewports: ${availableViewportNames.join(', ')}`,
      );
    }
  }
  const selectedViewportNames = new Set(requestedViewports);
  const viewports = requestedViewports.length > 0
    ? VIEWPORTS.filter((viewport) => selectedViewportNames.has(viewport.name))
    : [...VIEWPORTS];

  const outDir = values.out;
  if (outDir !== undefined && outDir.trim().length === 0) {
    throw new Error('--out requires a non-empty directory path');
  }

  const designRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');

  console.log(TOOL_DESCRIPTION);
  console.log(`Frontend: ${frontendUrl}`);
  console.log(`Backend:  ${backendUrl}`);
  console.log('');

  console.log('Checking application availability...');
  await checkService('Frontend', frontendUrl);
  const backendClient = new InventoryBackendClient(backendUrl);
  await backendClient.fetchAccounts();

  console.log('Ensuring realistic seed dataset...');
  const { actions } = await ensureInventoryDataset(backendClient, {
    resetTaxonomy: values['reset-taxonomy'] === true,
  });
  if (actions.length === 0) {
    console.log('  Existing data already matches the expected dataset; no seed changes needed.');
  } else {
    for (const action of actions) {
      console.log(`  - ${action}`);
    }
  }

  console.log('');
  console.log(
    `Capturing ${targets.length} state(s) across ${viewports.length} viewport(s) (${targets.length * viewports.length} screenshot(s))...`,
  );
  const results = await captureScreens(
    {
      baseUrl: frontendUrl,
      designRoot,
      outDir,
      targets,
      viewports,
    },
    (result) => {
      console.log(
        `  - ${result.target.screenId} [${result.target.stateSlug || 'default'}:${result.viewport.name}] -> ${result.outputPath}`,
      );
    },
  );

  console.log('');
  console.log(`Captured ${results.length} screenshot(s).`);
  if (outDir) {
    console.log('Staged output only: inventory screenshots were not modified.');
  }
}

main().catch((error: unknown) => {
  const message = errorMessage(error);
  console.error(`\nInventory capture failed: ${message}`);
  if (message.includes('Unknown') && message.includes('Available')) {
    console.error('Run with --help to see available options.');
  }
  process.exitCode = 1;
});
