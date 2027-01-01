# Verification Tooling

## Technology

| Tool | Responsibility |
|---|---|
| Node.js | Runtime and CLI |
| TypeScript | Verification implementation |
| Playwright | Browser automation, DOM inspection, and screenshot capture |
| Penpot MCP | Supported Penpot Cloud operations |
| Penpot REST API | Penpot Cloud operations not adequately supported by MCP |
| Image-diff utility | Pixel difference calculation and difference images |

Playwright is the sole browser automation framework.

## Penpot Integration

Use Penpot Cloud exclusively. Encapsulate MCP and REST API access behind a common TypeScript interface so comparison modules do not depend on the retrieval mechanism.

Verification must be read-only with respect to approved designs.

## Application Connection

The application must already be running. Configure its base URL or pass it to the CLI. Check availability before executing verification. Do not start or stop the application.

Example:

```bash
# Terminal 1 — start the Budget application
.dev/scripts/budget-dev start-stack

# Terminal 2 — run verification
npm run ux:verify -- --url http://localhost:5173 --screen accounts.list
```

## CLI

Support commands similar to:

```bash
npm run ux:verify
npm run ux:verify -- --screen accounts.list
npm run ux:verify -- --group accounts
npm run ux:verify -- --screen accounts.list --viewport desktop
```

Document the actual implemented syntax here when the CLI is built.

## Determinism

- Use a consistent browser engine and device scale factor.
- Wait for fonts and application data before measuring.
- Disable animations during screenshot capture.
- Normalize coordinates to CSS pixels.
- Account for scroll position, nested frames, and transformed elements.
- Make dynamic masks explicit and reviewable.
