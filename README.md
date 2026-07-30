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

Backend clone (empty for now): `/Users/richard/Desktop/8/BE-Hiv-awareness-app`
