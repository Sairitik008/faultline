# Test Strategy

## Current Tests

- **API Unit/Contract Test**: Vitest (`apps/api/src/index.test.ts`) verifying `GET /api/health` against `healthSchema`.
- **Web Unit Tests**: Vitest (`apps/web/src/app/app.spec.ts`) verifying the Angular `App` component.

## Planned Test Types & Tools

| Test Type | Tool | Status |
| --- | --- | --- |
| Unit | Vitest | Implemented (foundation) |
| Integration | Vitest | Planned |
| API & Contract | Vitest / Playwright | Planned |
| End-to-End | Playwright | Planned |
| Smoke | Playwright | Planned |
| Regression | Playwright | Planned |
| Cross-Browser | Playwright | Planned |
| Mobile | Playwright | Planned |
| Visual | Playwright | Planned |
| Accessibility | axe (with Playwright) | Planned |
| Performance | Lighthouse CI | Planned |
| Load | k6 | Planned |
| Security | CodeQL, OWASP ZAP | Planned |

