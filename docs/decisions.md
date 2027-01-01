# Decisions

- **Angular 21**: Angular 22 does not support Node 22.19.0, so the project stays on Angular 21.
- **One Cloudflare Worker**: One Worker serves Angular static files and `/api/*` routes.
- **Hono**: Hono is a lightweight framework suited to Cloudflare Workers.
- **Zod**: Zod provides shared runtime contracts and inferred TypeScript types.
- **npm Workspaces**: npm workspaces manage the repository without extra monorepo tooling.
- **`legacy-peer-deps=true`**: npm 10.9.3 fails with an `edgesOut` error while resolving Vitest peer dependencies without this setting.
