# AwareCampus — Frontend

Privacy-first student health education for Indian campuses. Built from the AwareCampus product design as a responsive Next.js web app (mobile-first for students, desktop for college/platform admins).

## Stack

- **Next.js 16** (App Router)
- **Tailwind CSS v4**
- **shadcn/ui** (Base UI)
- **Framer Motion** (lesson/progress/certificate motion only)
- Mock data only — wire to [BE-Hiv-awareness-app](https://github.com/infini8tystudios/BE-Hiv-awareness-app) later

## Design system

| Token | Role |
| --- | --- |
| Verdant `#1B6B57` | Primary / growth |
| Deep `#12483B` | Emphasis surfaces |
| Privacy lilac `#7C6FD0` | Privacy affordances only |
| Apricot `#E8935C` | Encouragement / “not quite” (never red for learner feedback) |
| Canvas `#F7F5F1` | Page background |
| Instrument Serif + Geist | Display + UI |

## Routes

| Path | Surface |
| --- | --- |
| `/` | Public landing |
| `/privacy` `/about` `/contact` | Trust pages |
| `/verify/[code]` | Public certificate verification |
| `/login` `/register` `/forgot-password` | Auth |
| `/onboarding/*` | Privacy contract + language |
| `/learn` | Student dashboard |
| `/learn/lessons/[id]` | Lesson (read → do) |
| `/learn/quiz/[moduleId]` | Module quiz |
| `/learn/assessment` `/learn/result` | Final assessment |
| `/certificate` `/ask` `/resources` `/profile` | Student tools |
| `/college/*` | College admin (aggregates only) |
| `/admin/*` | Platform content + review workflow |

## Scripts

```bash
npm install
npm run dev
```

## Quality gates (production)

AwareCampus is live — local hooks + required PR CI protect `main`.

| When | What |
| --- | --- |
| **Pre-commit** (Husky) | Secret scan + lint-staged (ESLint on staged TS/TSX) |
| **Pre-push** (Husky) | `lint:check` + `typecheck` + unit tests (Vitest) |
| **PR CI** (GitHub Actions) | Secretlint + lint + typecheck + unit + Next build; prod `npm audit` reported (Next/sharp pin tracked as follow-up) |

```bash
npm run lint:check
npm run typecheck
npm run quality:prepush   # same suite as pre-push
npm run secrets:check
```

After `npm install`, Husky installs via `prepare`. Do not skip hooks with `--no-verify` for production changes.

### Onboarding (Nilanchal & new FE engineers)

1. `npm install` → `npm run dev` (API on `:3001`, FE on `:3000`)
2. Before push, Husky runs lint/types/unit; CI re-runs on the PR including `next build`
3. Feature branch → PR → green checks → merge. Never push directly to `main`
4. E2E locally when needed: `npm run test:e2e:smoke` / `test:e2e:security` (Playwright); full e2e moves into CI in P1

Backend: [BE-Hiv-awareness-app](https://github.com/infini8tystudios/BE-Hiv-awareness-app)
