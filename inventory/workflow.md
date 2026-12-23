# Inventory Workflow

Reverse-engineering the implemented Budget application into documented inventory.

## Purpose

The inventory documents the **observed current application state** — what the application actually does, not what it should do. This serves as the factual baseline for:

- Understanding the existing implementation before creating or updating specifications
- Identifying gaps between current behavior and approved design
- Providing context for new features and changes
- Supporting visual verification and regression testing

## When to Use

- **Before creating specifications**: Understand what exists before defining what should be
- **After major refactoring**: Re-document changed behavior
- **When onboarding**: Learn the current application structure
- **Before design updates**: Ensure specifications align with actual capabilities

## Workflow

```
1. Identify scope (which screens, components, flows to document)
2. Inspect implementation source code
3. Run the application and observe behavior
4. Capture screenshots at all viewports
5. Document findings in inventory files
6. Cross-reference with existing specifications (if any)
7. Note deviations between inventory and specification
```

## Steps

### 1. Scope Identification

Determine what to document:
- **Screens**: Full-page views (list, settings, record pages)
- **Components**: Reusable UI elements (buttons, forms, panels)
- **Flows**: User journeys (create, edit, delete operations)
- **Layouts**: Structural patterns (main shell, form layout)

Check `budget-design/inventory/screens/_index.md` and similar index files to see what's already documented.

### 2. Source Code Inspection

Examine the implementation to understand structure:

**Screens**: `budget-frontend/src/application/features/*/pages/`
- Identify page components and their routes
- Note data fetching logic (React Query, useEffect)
- Find conditional rendering (loading, empty, error states)

**Components**: `budget-frontend/src/application/features/*/components/`
- Identify reusable UI elements
- Note props and state management
- Find interaction handlers

**Layouts**: `budget-frontend/src/application/application_shell/`
- Identify structural components (sidebar, app bar, content outlet)
- Note responsive behavior (viewport-dependent rendering)

### 3. Runtime Observation

Run the application and observe actual behavior:

```powershell
# Start the full stack
.dev/scripts/start-all

# Access the application
# Frontend: http://localhost:5173
# Backend: http://localhost:8080
```

Observe:
- Navigation flow and routing
- Data loading and display
- User interactions and feedback
- Error handling and edge cases
- Responsive behavior at different viewports

### 4. Screenshot Capture

Capture screenshots for documentation using Playwright:

**Viewports**:
- Desktop: 1440×900
- Tablet: 834×1112
- Mobile: 390×844

**States to capture** (where applicable):
- Empty (no data)
- Loading (data fetching)
- Loaded (data displayed)
- Error (failed operations)
- Interactive (hover, focus, selected)

**Screenshot naming**: `<screen-id>-<state>-<viewport>.png`

**Storage**: `budget-design/inventory/screens/<area>/`

Example script structure:
```javascript
const { chromium } = require('playwright');
const viewports = {
  desktop: { width: 1440, height: 900 },
  tablet: { width: 834, height: 1112 },
  mobile: { width: 390, height: 844 }
};

// Navigate to screen
// Manipulate state (clear data, mock API, interact)
// Capture screenshot at each viewport
```

### 5. Documentation

Write inventory files following the templates in `budget-design/inventory/AGENTS.md`:

**Screen files** (`inventory/screens/<area>/<screen-id>.screen.md`):
- ID, purpose, layout reference
- Components (only screen-specific, not layout components)
- Screenshots at all viewports
- Interactions and flows
- Implementation source path

**Component files** (`inventory/components/<area>/<component-id>.component.md`):
- ID, type, purpose
- Structure and behavior
- States table
- Implementation source path

**Layout files** (`inventory/layouts/<layout-id>.layout.md`):
- ID, purpose
- Structure with component references
- Navigation configuration
- Implementation source path

**Flow files** (`inventory/flows/<area>/<flow-id>.flow.md`):
- ID, purpose, entry point
- Preconditions
- Main flow steps
- Alternative paths
- Related components

### 6. Cross-Reference with Specification

Compare inventory with specification to identify:

**Alignment**: Inventory matches specification (approved design is implemented)

**Deviations**: Inventory differs from specification
- Implementation has features not in specification
- Specification describes features not yet implemented
- Behavioral differences between intended and actual

Document deviations in `budget-design/reviews/deviations/` with:
- What the specification says
- What the implementation does
- Whether the deviation is intentional or a bug

### 7. Update Index Files

Maintain catalogue files when adding or removing documents:

- `inventory/screens/_index.md` — Screen catalogue
- `inventory/components/_index.md` — Component catalogue
- `inventory/flows/_index.md` — Flow catalogue

## Tools and Techniques

### Browser Automation (Playwright)

**Screenshot capture**:
```javascript
await page.screenshot({ path: filepath, fullPage: false });
```

**State manipulation**:
- Clear database: API calls or direct database access
- Mock API responses: `page.route()` to intercept requests
- Network throttling: Extend loading states for capture
- Form interaction: Fill fields, click buttons, trigger validation

**Viewport testing**:
```javascript
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 }
});
```

### Source Code Analysis

**Key files to inspect**:
- Routes: `budget-frontend/src/application/routes.tsx`
- Page components: `budget-frontend/src/application/features/*/pages/`
- UI components: `budget-frontend/src/application/features/*/components/`
- Layout: `budget-frontend/src/application/application_shell/`
- Theme: `budget-frontend/src/theme.ts`

**What to look for**:
- Component props and state
- Conditional rendering logic
- Event handlers and user interactions
- Data fetching and caching
- Responsive breakpoints

### Database Inspection

**Check existing data**:
```sql
SELECT * FROM bank_accounts;
SELECT * FROM wallets;
SELECT * FROM expense_taxonomy_nodes;
```

**Create test data**:
- Use the application UI (preferred for observing real behavior)
- Use API endpoints directly (faster for setup)
- Use database scripts (for bulk data)

## Output Structure

```
budget-design/inventory/
├── AGENTS.md                    # Documentation conventions
├── workflow.md                  # This file
├── navigation.md                # Application navigation map
├── layouts/
│   ├── _index.md
│   └── <layout-id>.layout.md
├── screens/
│   ├── _index.md
│   └── <area>/
│       ├── <screen-id>.screen.md
│       └── <screen-id>-*.png    # Screenshots
├── components/
│   ├── _index.md
│   ├── application/
│   │   └── <component-id>.component.md
│   └── mui/
│       └── <component-id>.component.md
└── flows/
    ├── _index.md
    └── <area>/
        └── <flow-id>.flow.md
```

## Relationship to Other Workflows

### Forward Workflow (Design → Code)

The [design-to-code workflow](../../budget-docs/ux/workflow.md) describes how approved designs become implemented features. The inventory workflow is the **reverse**: documenting what's already implemented.

**When both exist**:
1. Inventory captures current state
2. Specification defines target state
3. Forward workflow implements changes
4. Inventory updates to reflect new state

### Verification Workflow

The [verification workflow](../verification/strategy.md) uses inventory screenshots as baselines for regression testing. Inventory must be accurate and up-to-date for verification to be meaningful.

### Specification Workflow

Inventory informs specification by:
- Revealing what already exists (avoid re-specifying)
- Identifying gaps (what needs specification)
- Providing implementation constraints (what's feasible)

## Quality Criteria

- **Accuracy**: Inventory matches observed behavior, not assumptions
- **Completeness**: All screens, components, flows, and layouts documented
- **Currency**: Inventory updated when implementation changes
- **Clarity**: Documentation understandable without running the application
- **Traceability**: Implementation source paths provided for verification

## Maintenance

Update inventory when:
- New screens, components, or flows are implemented
- Existing behavior changes significantly
- Layouts are restructured
- Component APIs change

Do **not** update inventory for:
- Cosmetic changes that don't affect behavior
- Bug fixes that restore specified behavior
- Internal refactoring without user-visible changes
