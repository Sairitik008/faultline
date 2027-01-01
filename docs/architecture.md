# Architecture

## Overview

FaultLine runs as a single Cloudflare Worker that serves both the Angular static files and the `/api/*` backend.

## Current Implementation

- **Frontend (`apps/web`)**: Angular 21 single-page application.
- **API (`apps/api`)**: Hono app on Cloudflare Workers with `GET /api/health`.
- **Shared Contracts (`packages/shared`)**: Zod schemas (`healthSchema`) and inferred TypeScript types shared between the API and frontend.

## Planned Architecture

- **API Layers**:
  - **Routes**: HTTP request handling and Zod validation.
  - **Services**: Business logic.
  - **Repositories**: Data access.
  - **D1**: Cloudflare D1 SQLite database.

