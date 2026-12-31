# Penpot Project References

## Team

- **Team ID:** `48990264-9594-81a5-8009-2cf93936a4ba`
- **Instance:** `design.penpot.app`

## Projects and Files

### Design System Project

| File | Purpose | File ID |
|------|---------|---------|
| Design System / MUI | Imported 3rd-party MUI component library | `af0d4999-2a12-80e9-8009-2e0ded6eeb0f` |
| Design System / Toolpad | Imported 3rd-party Toolpad component library | `af0d4999-2a12-80e9-8009-2e78179fc723` |
| Design System / Custom | Domain-agnostic reusable components | `af0d4999-2a12-80e9-8009-2d35bd57d316` |

### Application Project

| File | Purpose | File ID |
|------|---------|---------|
| Application / Screens | Full-page screen designs | `48990264-9594-81a5-8009-2d35f76d0b16` |
| Application / Components | Domain-specific application components | `48990264-9594-81a5-8009-2d3607ef9440` |
| Application / Flows | User journey and interaction flows | `af0d4999-2a12-80e9-8009-2d362c3590c2` |
| Application / Layouts | Reusable layout shells | `48990264-9594-81a5-8009-2d363963fdfe` |

## Rules and Conventions

### File Organization

- **Design System files** contain reusable components, colors, and typographies that can be shared across application files
- **Application files** contain screens, components, flows, and layouts specific to the Budget application
- Each file has its own local library and can connect to external shared libraries

### Library Connections

When working on application files, connect to design system libraries to access reusable components:
- Connect `Design System / MUI` for MUI components
- Connect `Design System / Toolpad` for Toolpad components
- Connect `Design System / Custom` for domain-agnostic reusable components
