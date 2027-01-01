# Penpot Project References

## Team

- **Team ID:** `d2b82a26-954c-8135-8009-2fc77a58afec`
- **Instance:** `localhost:9001`

## Projects and Files

### Design System Project

| File | Purpose | File ID |
|------|---------|---------|
| Design System / MUI | Imported 3rd-party MUI component library | `d2b82a26-954c-8135-8009-2fc9c87a2a31` |
| Design System / Toolpad | Imported 3rd-party Toolpad component library | `d2b82a26-954c-8135-8009-2fc9c05f20b0` |
| Design System / Custom | Domain-agnostic reusable components | `d2b82a26-954c-8135-8009-2fc9c061495a` |

### Application Project

| File | Purpose | File ID |
|------|---------|---------|
| Application / Screens | Full-page screen designs | `d2b82a26-954c-8135-8009-2fc9c06357e8` |
| Application / Components | Domain-specific application components | `d2b82a26-954c-8135-8009-2fc9c0680047` |
| Application / Flows | User journey and interaction flows | `d2b82a26-954c-8135-8009-2fc9c061495b` |
| Application / Layouts | Reusable layout shells | `d2b82a26-954c-8135-8009-2fc9c06193ad` |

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
