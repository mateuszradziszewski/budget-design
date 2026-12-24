# Repository Instructions

## Purpose

This repository contains documentation and tooling for understanding the existing Budget application, maintaining approved UX designs, and verifying implementation against those designs.

## Directory responsibilities

- `inventory/`: observed current application state.
- `specification/`: approved UX design and behavior.
- `verification/`: verification methodology, tooling, and local reports.

## Cross-directory rules

1. Keep inventory and specification separate. Do not copy visual specification details into inventory or implementation observations into approved specifications.
2. Specification describes only approved design decisions.
3. Verification must not automatically modify Penpot designs or specification documents.
4. Penpot editing and Markdown specification maintenance are separate tasks.
5. An accepted deviation does not itself change the approved design. It triggers a separate Penpot update task and a separate Markdown specification update task.
6. Do not maintain a permanent deviations registry. Preserve history through Git.
7. Do not modify application source code from this repository unless explicitly requested.

## Stable IDs and references

Use stable IDs independent of URL routes, React component names, source filenames, and Penpot-generated object IDs.

Examples:

- `accounts.list`
- `accounts.table`
- `app.component.sidebar`
- `layout.main`
- `app.flow.expenseTaxonomy.createGroup`

Declare an ID exactly once, in its owning document. References link the ID itself to the owning document and its main heading, for example:

[`accounts.list`](../screens/accounts/list.screen.md#accounts-list)

Use relative Markdown links and standard heading anchors. Do not use HTML anchors.

## Naming and authoring

- Use lowercase kebab-case filenames.
- The filename corresponds to the final segment of the stable ID.
- Use concise Markdown, descriptive headings, and tables where they improve clarity.
- Do not invent application behavior, design decisions, Penpot IDs, measurements, or tokens.
- Mark unavailable information as unknown or not verified.
- Keep directory-specific instructions in each directory's `AGENTS.md`.

## Autonomy

Agents may create, edit, rename, and reorganize documentation within the relevant directory according to its local instructions. Do not modify other directories without the task authorizing that work.
