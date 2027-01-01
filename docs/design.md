# Design

The application uses npm workspaces:

- `apps/web` for Angular
- `apps/api` for the Worker API
- `packages/shared` for shared contracts

Use clear file and symbol names that describe their purpose. Keep reusable logic in shared or existing modules instead of duplicating it.

The current design covers the foundation only. Shop-specific folders and components are planned.
