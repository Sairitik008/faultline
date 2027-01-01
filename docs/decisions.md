# Decisions

- **Angular 21**: Chosen as the frontend framework. Angular 22 does not support Node 22.19.0, so Angular must stay on 21.
- **One Cloudflare Worker**: Serves both the Angular static assets and `/api/*` routes from a single deployment unit.
- **Hono**: Lightweight, fast web framework for Cloudflare Workers.
- **Zod**: Shared schema validation and TypeScript type inference in `packages/shared`.
- **npm Workspaces**: Native monorepo management without extra tooling.
- **`legacy-peer-deps=true` in `.npmrc`**: npm 10.9.3 fails with an `edgesOut` error while resolving Vitest peer dependencies without this setting.

