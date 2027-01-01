// AUTO-GENERATED route registry: every former Next.js src/app/api/**/route.ts,
// mirrored 1:1 under backend/src/routes/** with identical paths and handlers.

import * as r0 from "./routes/announcements/route";
import * as r1 from "./routes/applications/route";
import * as r2 from "./routes/assignments/route";
import * as r3 from "./routes/attendance/route";
import * as r4 from "./routes/audit-logs/route";
import * as r5 from "./routes/batches/route";
import * as r6 from "./routes/bootcamps/route";
import * as r7 from "./routes/campuses/route";
import * as r8 from "./routes/certificates/route";
import * as r9 from "./routes/classrooms/route";
import * as r10 from "./routes/cms/route";
import * as r11 from "./routes/courses/route";
import * as r12 from "./routes/employers/route";
import * as r13 from "./routes/enrollments/route";
import * as r14 from "./routes/events/route";
import * as r15 from "./routes/internships/route";
import * as r16 from "./routes/inventory/route";
import * as r17 from "./routes/mentors/route";
import * as r18 from "./routes/notifications/route";
import * as r19 from "./routes/projects/route";
import * as r20 from "./routes/quizzes/route";
import * as r21 from "./routes/results/route";
import * as r22 from "./routes/security-events/route";
import * as r23 from "./routes/sponsors/route";
import * as r24 from "./routes/stats/route";
import * as r25 from "./routes/stipends/route";
import * as r26 from "./routes/submissions/route";
import * as r27 from "./routes/support-tickets/route";
import * as r28 from "./routes/uploads/route";
import * as r29 from "./routes/users/route";
import * as r30 from "./routes/ai/chat/route";
import * as r31 from "./routes/attendance/check-in/route";
import * as r32 from "./routes/attendance/check-out/route";
import * as r33 from "./routes/attendance/corrections/route";
import * as r34 from "./routes/attendance/enterprise/route";
import * as r35 from "./routes/attendance/manual/route";
import * as r36 from "./routes/attendance/overview/route";
import * as r37 from "./routes/attendance/roster/route";
import * as r38 from "./routes/attendance/session/route";
import * as r39 from "./routes/attendance/settings/route";
import * as r40 from "./routes/attendance/today/route";
import * as r41 from "./routes/auth/activate/route";
import * as r42 from "./routes/auth/change-password/route";
import * as r43 from "./routes/auth/forgot-password/route";
import * as r44 from "./routes/auth/login/route";
import * as r45 from "./routes/auth/logout/route";
import * as r46 from "./routes/auth/me/route";
import * as r47 from "./routes/auth/mfa/route";
import * as r48 from "./routes/auth/preferences/route";
import * as r49 from "./routes/auth/resend-otp/route";
import * as r50 from "./routes/auth/reset-password/route";
import * as r51 from "./routes/auth/sessions/route";
import * as r52 from "./routes/auth/verify-otp/route";
import * as r53 from "./routes/hr/email-diagnostics/route";
import * as r54 from "./routes/hr/overview/route";
import * as r55 from "./routes/public/events/route";
import * as r56 from "./routes/public/projects/route";
import * as r57 from "./routes/public/sponsors/route";
import * as r58 from "./routes/public/stats/route";
import * as r59 from "./routes/reports/attendance/route";
import * as r60 from "./routes/security/overview/route";
import * as r61 from "./routes/setup/hr/route";
import * as r62 from "./routes/student/home/route";
import * as r63 from "./routes/users/repair-permissions/route";
import * as r64 from "./routes/applications/[id]/route";
import * as r65 from "./routes/assignments/[id]/route";
import * as r66 from "./routes/batches/[id]/route";
import * as r67 from "./routes/bootcamps/[id]/route";
import * as r68 from "./routes/certificates/[id]/route";
import * as r69 from "./routes/cms/[id]/route";
import * as r70 from "./routes/events/[id]/route";
import * as r71 from "./routes/inventory/[id]/route";
import * as r72 from "./routes/mentors/[id]/route";
import * as r73 from "./routes/quizzes/[id]/route";
import * as r74 from "./routes/stipends/[id]/route";
import * as r75 from "./routes/submissions/[id]/route";
import * as r76 from "./routes/users/[id]/route";
import * as r77 from "./routes/attendance/qr/challenge/route";
import * as r78 from "./routes/attendance/qr/confirm/route";
import * as r79 from "./routes/attendance/qr/scan/route";
import * as r80 from "./routes/attendance/session/my/route";
import * as r81 from "./routes/attendance/session/scan/route";
import * as r82 from "./routes/attendance/corrections/[id]/route";
import * as r83 from "./routes/batches/[id]/students/route";
import * as r84 from "./routes/certificates/verify/[id]/route";
import * as r85 from "./routes/quizzes/[id]/attempt/route";
import * as r86 from "./routes/users/[id]/actions/route";

export interface RouteEntry { path: string; methods: string[]; module: Record<string, unknown>; }
export const routes: RouteEntry[] = [
  { path: "/api/announcements", methods: ["GET", "POST"].map(String), module: r0 as Record<string, unknown> },
  { path: "/api/applications", methods: ["GET", "POST"].map(String), module: r1 as Record<string, unknown> },
  { path: "/api/assignments", methods: ["GET", "POST"].map(String), module: r2 as Record<string, unknown> },
  { path: "/api/attendance", methods: ["GET", "POST"].map(String), module: r3 as Record<string, unknown> },
  { path: "/api/audit-logs", methods: ["GET"].map(String), module: r4 as Record<string, unknown> },
  { path: "/api/batches", methods: ["GET", "POST"].map(String), module: r5 as Record<string, unknown> },
  { path: "/api/bootcamps", methods: ["GET", "PATCH", "POST"].map(String), module: r6 as Record<string, unknown> },
  { path: "/api/campuses", methods: ["GET", "POST"].map(String), module: r7 as Record<string, unknown> },
  { path: "/api/certificates", methods: ["GET", "POST"].map(String), module: r8 as Record<string, unknown> },
  { path: "/api/classrooms", methods: ["GET", "POST"].map(String), module: r9 as Record<string, unknown> },
  { path: "/api/cms", methods: ["GET", "POST"].map(String), module: r10 as Record<string, unknown> },
  { path: "/api/courses", methods: ["GET", "POST"].map(String), module: r11 as Record<string, unknown> },
  { path: "/api/employers", methods: ["GET", "POST"].map(String), module: r12 as Record<string, unknown> },
  { path: "/api/enrollments", methods: ["GET", "POST"].map(String), module: r13 as Record<string, unknown> },
  { path: "/api/events", methods: ["GET", "POST"].map(String), module: r14 as Record<string, unknown> },
  { path: "/api/internships", methods: ["GET", "POST"].map(String), module: r15 as Record<string, unknown> },
  { path: "/api/inventory", methods: ["GET", "POST"].map(String), module: r16 as Record<string, unknown> },
  { path: "/api/mentors", methods: ["GET"].map(String), module: r17 as Record<string, unknown> },
  { path: "/api/notifications", methods: ["GET", "POST"].map(String), module: r18 as Record<string, unknown> },
  { path: "/api/projects", methods: ["GET", "POST"].map(String), module: r19 as Record<string, unknown> },
  { path: "/api/quizzes", methods: ["GET", "POST"].map(String), module: r20 as Record<string, unknown> },
  { path: "/api/results", methods: ["GET", "POST"].map(String), module: r21 as Record<string, unknown> },
  { path: "/api/security-events", methods: ["GET"].map(String), module: r22 as Record<string, unknown> },
  { path: "/api/sponsors", methods: ["GET", "POST"].map(String), module: r23 as Record<string, unknown> },
  { path: "/api/stats", methods: ["GET"].map(String), module: r24 as Record<string, unknown> },
  { path: "/api/stipends", methods: ["GET", "POST"].map(String), module: r25 as Record<string, unknown> },
  { path: "/api/submissions", methods: ["GET", "POST"].map(String), module: r26 as Record<string, unknown> },
  { path: "/api/support-tickets", methods: ["GET", "POST"].map(String), module: r27 as Record<string, unknown> },
  { path: "/api/uploads", methods: ["POST"].map(String), module: r28 as Record<string, unknown> },
  { path: "/api/users", methods: ["GET", "POST"].map(String), module: r29 as Record<string, unknown> },
  { path: "/api/ai/chat", methods: ["POST"].map(String), module: r30 as Record<string, unknown> },
  { path: "/api/attendance/check-in", methods: ["POST"].map(String), module: r31 as Record<string, unknown> },
  { path: "/api/attendance/check-out", methods: ["POST"].map(String), module: r32 as Record<string, unknown> },
  { path: "/api/attendance/corrections", methods: ["GET", "POST"].map(String), module: r33 as Record<string, unknown> },
  { path: "/api/attendance/enterprise", methods: ["GET", "POST"].map(String), module: r34 as Record<string, unknown> },
  { path: "/api/attendance/manual", methods: ["POST"].map(String), module: r35 as Record<string, unknown> },
  { path: "/api/attendance/overview", methods: ["GET"].map(String), module: r36 as Record<string, unknown> },
  { path: "/api/attendance/roster", methods: ["GET"].map(String), module: r37 as Record<string, unknown> },
  { path: "/api/attendance/session", methods: ["GET", "PATCH", "POST"].map(String), module: r38 as Record<string, unknown> },
  { path: "/api/attendance/settings", methods: ["GET", "PATCH"].map(String), module: r39 as Record<string, unknown> },
  { path: "/api/attendance/today", methods: ["GET"].map(String), module: r40 as Record<string, unknown> },
  { path: "/api/auth/activate", methods: ["GET", "POST"].map(String), module: r41 as Record<string, unknown> },
  { path: "/api/auth/change-password", methods: ["POST"].map(String), module: r42 as Record<string, unknown> },
  { path: "/api/auth/forgot-password", methods: ["POST"].map(String), module: r43 as Record<string, unknown> },
  { path: "/api/auth/login", methods: ["POST"].map(String), module: r44 as Record<string, unknown> },
  { path: "/api/auth/logout", methods: ["POST"].map(String), module: r45 as Record<string, unknown> },
  { path: "/api/auth/me", methods: ["GET"].map(String), module: r46 as Record<string, unknown> },
  { path: "/api/auth/mfa", methods: ["GET", "POST"].map(String), module: r47 as Record<string, unknown> },
  { path: "/api/auth/preferences", methods: ["PATCH"].map(String), module: r48 as Record<string, unknown> },
  { path: "/api/auth/resend-otp", methods: ["POST"].map(String), module: r49 as Record<string, unknown> },
  { path: "/api/auth/reset-password", methods: ["POST"].map(String), module: r50 as Record<string, unknown> },
  { path: "/api/auth/sessions", methods: ["DELETE", "GET"].map(String), module: r51 as Record<string, unknown> },
  { path: "/api/auth/verify-otp", methods: ["POST"].map(String), module: r52 as Record<string, unknown> },
  { path: "/api/hr/email-diagnostics", methods: ["GET", "POST"].map(String), module: r53 as Record<string, unknown> },
  { path: "/api/hr/overview", methods: ["GET"].map(String), module: r54 as Record<string, unknown> },
  { path: "/api/public/events", methods: ["GET"].map(String), module: r55 as Record<string, unknown> },
  { path: "/api/public/projects", methods: ["GET"].map(String), module: r56 as Record<string, unknown> },
  { path: "/api/public/sponsors", methods: ["GET"].map(String), module: r57 as Record<string, unknown> },
  { path: "/api/public/stats", methods: ["GET"].map(String), module: r58 as Record<string, unknown> },
  { path: "/api/reports/attendance", methods: ["GET"].map(String), module: r59 as Record<string, unknown> },
  { path: "/api/security/overview", methods: ["GET"].map(String), module: r60 as Record<string, unknown> },
  { path: "/api/setup/hr", methods: ["POST"].map(String), module: r61 as Record<string, unknown> },
  { path: "/api/student/home", methods: ["GET"].map(String), module: r62 as Record<string, unknown> },
  { path: "/api/users/repair-permissions", methods: ["POST"].map(String), module: r63 as Record<string, unknown> },
  { path: "/api/applications/:id", methods: ["GET", "PATCH"].map(String), module: r64 as Record<string, unknown> },
  { path: "/api/assignments/:id", methods: ["DELETE", "GET", "PATCH"].map(String), module: r65 as Record<string, unknown> },
  { path: "/api/batches/:id", methods: ["DELETE", "GET", "PATCH"].map(String), module: r66 as Record<string, unknown> },
  { path: "/api/bootcamps/:id", methods: ["DELETE", "GET", "PATCH"].map(String), module: r67 as Record<string, unknown> },
  { path: "/api/certificates/:id", methods: ["PATCH"].map(String), module: r68 as Record<string, unknown> },
  { path: "/api/cms/:id", methods: ["DELETE", "GET", "PATCH"].map(String), module: r69 as Record<string, unknown> },
  { path: "/api/events/:id", methods: ["DELETE"].map(String), module: r70 as Record<string, unknown> },
  { path: "/api/inventory/:id", methods: ["DELETE", "PATCH"].map(String), module: r71 as Record<string, unknown> },
  { path: "/api/mentors/:id", methods: ["GET"].map(String), module: r72 as Record<string, unknown> },
  { path: "/api/quizzes/:id", methods: ["DELETE", "GET", "PATCH"].map(String), module: r73 as Record<string, unknown> },
  { path: "/api/stipends/:id", methods: ["PATCH"].map(String), module: r74 as Record<string, unknown> },
  { path: "/api/submissions/:id", methods: ["GET", "PATCH"].map(String), module: r75 as Record<string, unknown> },
  { path: "/api/users/:id", methods: ["DELETE", "GET", "PATCH"].map(String), module: r76 as Record<string, unknown> },
  { path: "/api/attendance/qr/challenge", methods: ["GET", "POST"].map(String), module: r77 as Record<string, unknown> },
  { path: "/api/attendance/qr/confirm", methods: ["GET", "POST"].map(String), module: r78 as Record<string, unknown> },
  { path: "/api/attendance/qr/scan", methods: ["GET", "POST"].map(String), module: r79 as Record<string, unknown> },
  { path: "/api/attendance/session/my", methods: ["GET"].map(String), module: r80 as Record<string, unknown> },
  { path: "/api/attendance/session/scan", methods: ["POST"].map(String), module: r81 as Record<string, unknown> },
  { path: "/api/attendance/corrections/:id", methods: ["PATCH"].map(String), module: r82 as Record<string, unknown> },
  { path: "/api/batches/:id/students", methods: ["GET", "POST"].map(String), module: r83 as Record<string, unknown> },
  { path: "/api/certificates/verify/:id", methods: ["GET"].map(String), module: r84 as Record<string, unknown> },
  { path: "/api/quizzes/:id/attempt", methods: ["GET", "POST"].map(String), module: r85 as Record<string, unknown> },
  { path: "/api/users/:id/actions", methods: ["POST"].map(String), module: r86 as Record<string, unknown> },
];
