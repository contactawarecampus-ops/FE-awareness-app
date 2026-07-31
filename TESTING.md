# Frontend testing

## Strategy

| Layer | Tool | Scope |
| --- | --- | --- |
| Backend | Nest unit + e2e | Auth, student APIs, tenancy (already covered in BE) |
| Frontend security helpers | Vitest | Validation, route guards, BFF allowlist, open-redirect |
| Critical journeys + security UX | Playwright | Redirects, deny-by-default staff UI, unauthorized BFF, XSS escape |
| Component unit tests | Vitest/RTL | Only where meaningful business logic exists |
| Visual polish | Manual QA | Before release |

Do **not** E2E every button — cover critical paths and security-visible behavior.

## Commands

```bash
# Unit / security helpers (no servers)
npm test

# Playwright security suite (FE must already be running on :3000)
npm run test:e2e:security

# Optional: let Playwright start `next dev`
PLAYWRIGHT_WEB_SERVER=1 npm run test:e2e:security
```

## Security scenarios — coverage map

| Scenario | Status | Where |
| --- | --- | --- |
| Protected routes redirect unauthenticated users | Covered | Playwright `e2e/security` + middleware |
| Students cannot access admin pages | Covered | Middleware deny-by-default + Playwright |
| Admins cannot access medical-review unless authorized | **N/A** | Staff RBAC / medical-review not built yet |
| URL tampering across institutions | Partial | BE scopes by JWT `collegeId`; FE BFF blocks non-student prefixes. Full cross-tenant E2E when multi-college fixtures exist |
| Invalid IDs return proper errors | Covered | Vitest slug/cert + Playwright verify/BFF |
| Expired JWT handling | Covered | RSC → `/api/auth/clear-session` clears cookie then login (no loop) |
| Refresh token rotation | **N/A** | Not implemented (single 1h access JWT) |
| XSS input handling | Covered | Zod validation + React escape; Playwright dialog check |
| CSRF protection | Covered (posture) | httpOnly + `SameSite=Lax` session cookie; no separate CSRF token (same-origin BFF) |
| File upload validation | **N/A** | No upload endpoints yet |
| Unauthorized API responses | Covered | Playwright `GET /api/bff/student/*` → 401 |

## Notes

- Admin/college UI is mock-only and **denied by default** for any session until real RBAC ships.
- Institution isolation for student data is enforced primarily on the Nest API; keep BE e2e as source of truth for tenancy.
