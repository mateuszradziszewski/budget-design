/**
 * CLI entry point scaffold.
 * Parse scope and URL arguments, load specifications and mappings,
 * connect to Penpot Cloud, run comparisons, and write local reports.
 */
async function main() {
  console.log('UX verification toolkit scaffold.');
  console.log('The application must already be running.');
  console.log('Verification orchestration is not implemented yet.');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
