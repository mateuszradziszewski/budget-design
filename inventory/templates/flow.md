# Flow Name

- ID: `app.flow.domain.action`
- Purpose: Brief description.
- Entry Point: [`app.screen.id`](../../screens/area/area-feature.screen.md#heading)

## Preconditions

- Required conditions.

## Main Flow

1. User performs an action.
2. Application responds.
3. User provides input.
4. Application completes the operation.

## Form Input Values

Record only exact values entered, selected, toggled, or changed through form or editor controls, including validation inputs. Do not record displayed values, messages, labels, ordering, or expected outputs; describe those in the flow steps or alternative paths. Use "None." when the flow requires no form inputs. Values must be reproducible for testing and verification; extract them from E2E test factories when available.

- **Account name**: "Personal Checking"
- **Initial balance**: 2500
- **Currency**: PLN

## Alternative Paths

### Validation Error

Describe the observed behavior.

### Cancellation

Describe the observed behavior.

### Operation Failure

Describe the user-visible failure behavior.

## Related Components

- [`component.id`](../../../design_system/3rd_party/mui/file.component.md#heading)
