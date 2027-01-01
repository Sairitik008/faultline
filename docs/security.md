# Security

## Threat Model

| Risk | Protection | Status |
| --- | --- | --- |
| Unauthorized API access | Session/token authentication | Planned |
| SQL injection | Parameterized D1 queries | Planned |
| Invalid input / payload tampering | Zod schema validation | Planned |
| Cross-Site Scripting (XSS) | Angular built-in sanitization & CSP headers | Planned |
| Cross-Site Request Forgery (CSRF) | SameSite cookies / CSRF tokens | Planned |
| Brute-force login | Rate limiting | Planned |
| Secret leakage | `.gitignore` for `.env`/`.dev.vars`, no secrets in repo | Planned |

## Dependency Auditing

- `npm audit --omit=dev` is the check for shipped production code.
- Development tools may have open advisories that must be reviewed, but they do not ship in production.

