# Architecture

One Cloudflare Worker will serve the Angular static files and the `/api` routes.

The planned API layers are routes, services, repositories, and D1. Shared Zod contracts will define data passed between the API and frontend.

The current foundation has the Worker entry point, the health route, and the shared health contract. The remaining layers and database are planned.
