# FaultLine

FaultLine is an Angular online shop application with a Cloudflare Worker API. It is being built as a testable foundation for a demo shop.

## Requirements

- Node.js 22.19.0
- npm

## Setup

```bash
npm install
```

## Run

```bash
npm run dev:web
npm run dev:api
```

The API development server serves the app on port 8787 and exposes `/api/health`.

## Folder Structure

- `apps/web` — Angular 21 frontend
- `apps/api` — Hono Cloudflare Worker API
- `packages/shared` — Shared Zod contracts
- `docs` — Project documentation
- `.agents/skills` — Repository agent skills

## Status

Phase 1 (Foundation) exists now: npm workspaces, Angular 21 shell, Hono API, shared Zod health contract, and project documents.

CI/CD, the database, authentication, shop features, Playwright tests, Docker, dashboard features, and polish are planned.

