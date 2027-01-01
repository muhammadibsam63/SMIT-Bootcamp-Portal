# SMIT BOOTCAMP API (Express backend)

Node + Express + Mongoose backend for SMIT BOOTCAMP. The frontend
(`https://smit-bootcamp.vercel.app`) talks to this API when
`NEXT_PUBLIC_API_URL` is set on the frontend project; otherwise it keeps
using its built-in Next.js route handlers (identical code).

## Structure

```
backend/
  api/index.ts          Vercel serverless entry (all /api/* rewrites here)
  src/app.ts            Express app: helmet, exact-origin CORS (credentials),
                        Origin-check CSRF on mutations, /api/health, adapter
  src/server.ts         Local/long-running server entry (PORT, default 4000)
  src/routes-registry.ts  Generated registry of all 87 route files / 142 handlers
  src/routes/**         Every former src/app/api/**/route.ts, path-preserved
  src/lib/**            Services + Mongoose models (copied from frontend src/lib)
  src/shims/            next/server + next/headers shims over web Request/Response
                        and an AsyncLocalStorage cookie context, so handlers run
                        byte-identical to the Next.js originals (parity by construction)
  scripts/smoke.ts      In-memory-Mongo smoke test (npm run test:smoke)
```

Session cookie: `smit_session` (jose JWT + server-side Session record,
Argon2 password hashing, roles HR/Staff/Mentor/Student). In production the
cookie is `HttpOnly; Secure; SameSite=None` for cross-site frontend calls,
with exact-origin CORS + Origin-check CSRF on mutations.

## Run

```bash
cp .env.example .env   # fill real values (same as frontend project)
npm install
npm run dev            # http://localhost:4000/api/health
npm run typecheck
npm run test:smoke     # ephemeral in-memory MongoDB, no real env needed
```

## Deploy (Vercel)

Separate Vercel project `smit-bootcamp-api` with root directory `backend`.
Set every variable from `.env.example` in that project's env settings
(secret values cannot be copied out of the frontend project — Vercel env
vars are write-only — so re-enter them), then set
`NEXT_PUBLIC_API_URL=https://smit-bootcamp-api.vercel.app` on the frontend
project and redeploy the frontend.

## Endpoints (142 handlers + health)

| Method | Path |
|---|---|
| GET | `/api/health` |
| POST | `/api/ai/chat` |
| GET | `/api/announcements` |
| POST | `/api/announcements` |
| GET | `/api/applications` |
| POST | `/api/applications` |
| GET | `/api/applications/:id` |
| PATCH | `/api/applications/:id` |
| GET | `/api/assignments` |
| POST | `/api/assignments` |
| DELETE | `/api/assignments/:id` |
| GET | `/api/assignments/:id` |
| PATCH | `/api/assignments/:id` |
| GET | `/api/attendance` |
| POST | `/api/attendance` |
| POST | `/api/attendance/check-in` |
| POST | `/api/attendance/check-out` |
| GET | `/api/attendance/corrections` |
| POST | `/api/attendance/corrections` |
| PATCH | `/api/attendance/corrections/:id` |
| GET | `/api/attendance/enterprise` |
| POST | `/api/attendance/enterprise` |
| POST | `/api/attendance/manual` |
| GET | `/api/attendance/overview` |
| GET | `/api/attendance/qr/challenge` |
| POST | `/api/attendance/qr/challenge` |
| GET | `/api/attendance/qr/confirm` |
| POST | `/api/attendance/qr/confirm` |
| GET | `/api/attendance/qr/scan` |
| POST | `/api/attendance/qr/scan` |
| GET | `/api/attendance/roster` |
| GET | `/api/attendance/session` |
| PATCH | `/api/attendance/session` |
| POST | `/api/attendance/session` |
| GET | `/api/attendance/session/my` |
| POST | `/api/attendance/session/scan` |
| GET | `/api/attendance/settings` |
| PATCH | `/api/attendance/settings` |
| GET | `/api/attendance/today` |
| GET | `/api/audit-logs` |
| GET | `/api/auth/activate` |
| POST | `/api/auth/activate` |
| POST | `/api/auth/change-password` |
| POST | `/api/auth/forgot-password` |
| POST | `/api/auth/login` |
| POST | `/api/auth/logout` |
| GET | `/api/auth/me` |
| GET | `/api/auth/mfa` |
| POST | `/api/auth/mfa` |
| PATCH | `/api/auth/preferences` |
| POST | `/api/auth/resend-otp` |
| POST | `/api/auth/reset-password` |
| DELETE | `/api/auth/sessions` |
| GET | `/api/auth/sessions` |
| POST | `/api/auth/verify-otp` |
| GET | `/api/batches` |
| POST | `/api/batches` |
| DELETE | `/api/batches/:id` |
| GET | `/api/batches/:id` |
| PATCH | `/api/batches/:id` |
| GET | `/api/batches/:id/students` |
| POST | `/api/batches/:id/students` |
| GET | `/api/bootcamps` |
| PATCH | `/api/bootcamps` |
| POST | `/api/bootcamps` |
| DELETE | `/api/bootcamps/:id` |
| GET | `/api/bootcamps/:id` |
| PATCH | `/api/bootcamps/:id` |
| GET | `/api/campuses` |
| POST | `/api/campuses` |
| GET | `/api/certificates` |
| POST | `/api/certificates` |
| PATCH | `/api/certificates/:id` |
| GET | `/api/certificates/verify/:id` |
| GET | `/api/classrooms` |
| POST | `/api/classrooms` |
| GET | `/api/cms` |
| POST | `/api/cms` |
| DELETE | `/api/cms/:id` |
| GET | `/api/cms/:id` |
| PATCH | `/api/cms/:id` |
| GET | `/api/courses` |
| POST | `/api/courses` |
| GET | `/api/employers` |
| POST | `/api/employers` |
| GET | `/api/enrollments` |
| POST | `/api/enrollments` |
| GET | `/api/events` |
| POST | `/api/events` |
| DELETE | `/api/events/:id` |
| GET | `/api/hr/email-diagnostics` |
| POST | `/api/hr/email-diagnostics` |
| GET | `/api/hr/overview` |
| GET | `/api/internships` |
| POST | `/api/internships` |
| GET | `/api/inventory` |
| POST | `/api/inventory` |
| DELETE | `/api/inventory/:id` |
| PATCH | `/api/inventory/:id` |
| GET | `/api/mentors` |
| GET | `/api/mentors/:id` |
| GET | `/api/notifications` |
| POST | `/api/notifications` |
| GET | `/api/projects` |
| POST | `/api/projects` |
| GET | `/api/public/events` |
| GET | `/api/public/projects` |
| GET | `/api/public/sponsors` |
| GET | `/api/public/stats` |
| GET | `/api/quizzes` |
| POST | `/api/quizzes` |
| DELETE | `/api/quizzes/:id` |
| GET | `/api/quizzes/:id` |
| PATCH | `/api/quizzes/:id` |
| GET | `/api/quizzes/:id/attempt` |
| POST | `/api/quizzes/:id/attempt` |
| GET | `/api/reports/attendance` |
| GET | `/api/results` |
| POST | `/api/results` |
| GET | `/api/security-events` |
| GET | `/api/security/overview` |
| POST | `/api/setup/hr` |
| GET | `/api/sponsors` |
| POST | `/api/sponsors` |
| GET | `/api/stats` |
| GET | `/api/stipends` |
| POST | `/api/stipends` |
| PATCH | `/api/stipends/:id` |
| GET | `/api/student/home` |
| GET | `/api/submissions` |
| POST | `/api/submissions` |
| GET | `/api/submissions/:id` |
| PATCH | `/api/submissions/:id` |
| GET | `/api/support-tickets` |
| POST | `/api/support-tickets` |
| POST | `/api/uploads` |
| GET | `/api/users` |
| POST | `/api/users` |
| DELETE | `/api/users/:id` |
| GET | `/api/users/:id` |
| PATCH | `/api/users/:id` |
| POST | `/api/users/:id/actions` |
| POST | `/api/users/repair-permissions` |
