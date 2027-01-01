# FaultLine

[![CI](https://github.com/Sairitik008/faultline/actions/workflows/ci.yml/badge.svg)](https://github.com/Sairitik008/faultline/actions/workflows/ci.yml)

An Angular shop app plus API, built to be tested by a Playwright framework.

## Requirements

- Node.js `22.19.0` (see `.nvmrc`)
- npm (comes with Node 22.19.0)

## Setup

```bash
npm install
```

## Run

- Build the web app: `npm run build`
- Run the API (serves built web assets and `/api/*`): `npm run dev:api`
- Run the web dev server: `npm run dev:web`
- Run typecheck: `npm run typecheck`
- Run tests: `npm test`

## Folder Structure

- `apps/web` — Angular 21 frontend application
- `apps/api` — Cloudflare Worker API (Hono)
- `packages/shared` — Shared Zod schemas and TypeScript types
- `docs` — Project documentation
- `.agents/skills` — Agent skills

## Deployment

- **Production**: Deploys automatically from `main` to Cloudflare Workers via GitHub Actions (`.github/workflows/ci.yml`) after the `verify` job passes, followed by a smoke test and automatic rollback on failure.
- **Pull Request Previews**: Planned (not yet implemented).

## Status

Phase 1 (Foundation) in progress:
- Implemented: Monorepo workspace, Angular 21 shell, Hono API with `/api/health`, shared Zod health contract, and documentation.
- Planned: CI/CD, D1 database, authentication, shop UI, Playwright framework, and additional test suites (see `docs/phases.md`).

