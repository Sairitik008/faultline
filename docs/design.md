# Design

## Folder Layout

- `apps/web`: Angular 21 frontend.
- `apps/api`: Cloudflare Worker API (Hono).
- `packages/shared`: Shared Zod schemas and TypeScript types (`@faultline/shared`).
- `docs`: Project documentation.
- `.agents/skills`: Agent verification and workflow skills.

## Naming Conventions

- Use kebab-case for file and directory names.
- Use camelCase for variables and functions, PascalCase for types, classes, and interfaces.
- Prefix shared workspace packages with `@faultline/`.

## Code Reuse Rules

- Define all API request/response contracts in `packages/shared` using Zod and infer TypeScript types from them.
- Reuse existing helpers, schemas, and services before writing new ones.
- Keep route handlers thin; delegate business logic to services and data access to repositories (planned).

