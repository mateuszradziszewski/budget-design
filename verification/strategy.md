# Verification Strategy

## Purpose

Verify that the running Budget application conforms to the approved UX specification and its corresponding Penpot Cloud designs.

## Scope

Verification can be manually executed for:
- The full application.
- A selected screen identified by stable UX ID.
- A group of screens by functional area.

All approved viewport sizes for the selected scope must be covered.

## Workflow

1. Load the approved Markdown specification.
2. Retrieve corresponding design information and frame exports from Penpot Cloud.
3. Inspect the already-running application.
4. Extract actual element geometry and computed styles using Playwright.
5. Compare geometry.
6. Compare styling.
7. Capture and compare screenshots.
8. Generate a report and supporting evidence.

## Execution

Verification is manually triggered. The application must already be running. The toolkit accepts its URL and must check availability before execution.

## Discrepancy Resolution

A discrepancy is either an implementation defect or a potential design change.

### Implementation defect

Fix the application implementation, then rerun verification.

### Potential design change

1. Record the discrepancy and evidence.
2. Obtain explicit approval for the proposed deviation.
3. If approved, create a separate task to update the Penpot design.
4. Create a separate task to update the Markdown specification to match the newly approved design.
5. Rerun verification.

Approval does not automatically modify Penpot or Markdown. Do not silently accept differences or maintain a permanent deviations registry. Preserve history through Git.

## Reporting

Report the screens and viewports tested, checks performed, passed/failed/unverifiable results, expected and actual values, measured differences, and supporting evidence.
