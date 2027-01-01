# Security

| Risk | Protection | Status |
| --- | --- | --- |
| Unauthorized access | Authentication and authorization checks | Planned |
| Injection attacks | Input validation and parameterized data access | Planned |
| Cross-site scripting | Framework escaping and strict content policies | Planned |
| Dependency vulnerabilities | Dependency review and update process | Planned |
| Secret exposure | Environment-based secrets and secret scanning | Planned |
| Excessive or abusive requests | Rate limiting and request controls | Planned |

Use `npm audit --omit=dev` to check shipped code dependencies. Development tools may have open advisories that require review.
