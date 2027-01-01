/**
 * Smoke test: boots the Express API against an ephemeral in-memory MongoDB
 * and exercises health, auth guards, public stats and the full
 * login -> session cookie -> /auth/me -> logout flow.
 * Run: npm run test:smoke
 */
import { MongoMemoryServer } from "mongodb-memory-server";

let failures = 0;
function check(name: string, cond: boolean, extra = "") {
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}${extra ? `  (${extra})` : ""}`);
  if (!cond) failures++;
}

async function main() {
  const mongo = await MongoMemoryServer.create({ binary: { version: "7.0.24" } });
  process.env.MONGODB_URI = mongo.getUri("smit-smoke");
  process.env.SESSION_SECRET = "smoke-test-secret-at-least-32-characters-long";
  process.env.NODE_ENV = "test";

  const { default: app } = await import("../src/app");
  const { routes } = await import("../src/routes-registry");
  const { connectDB } = await import("../src/lib/db");
  const { User } = await import("../src/lib/models/User");
  const { hashPassword } = await import("../src/lib/auth/password");

  check("route registry has 87 route files", routes.length === 87, `got ${routes.length}`);
  const handlerCount = routes.reduce((n, r) => n + r.methods.length, 0);
  check("142 method handlers registered", handlerCount === 142, `got ${handlerCount}`);

  await connectDB();
  await User.create({
    email: "smoke@example.com",
    name: "Smoke HR",
    role: "hr",
    status: "active",
    emailVerified: true,
    passwordHash: await hashPassword("smoke-pass-6"),
  });

  const server = app.listen(0);
  const port = (server.address() as { port: number }).port;
  const base = `http://127.0.0.1:${port}`;
  try {
    const health = await fetch(`${base}/api/health`);
    const healthJson: any = await health.json();
    check("GET /api/health 200 + db connected", health.status === 200 && healthJson.data.db.state === "connected", JSON.stringify(healthJson.data.db));
    check("health reports 87 routes", healthJson.data.routes === 87);

    const me = await fetch(`${base}/api/auth/me`);
    check("GET /api/auth/me unauthenticated -> 401", me.status === 401, `got ${me.status}`);

    const users = await fetch(`${base}/api/users`);
    check("GET /api/users unauthenticated -> 401", users.status === 401, `got ${users.status}`);

    const stats = await fetch(`${base}/api/public/stats`);
    const statsJson: any = await stats.json();
    check("GET /api/public/stats 200 real counts", stats.status === 200 && statsJson.success === true && typeof statsJson.data.bootcamps === "number", JSON.stringify(statsJson.data));

    const bad = await fetch(`${base}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "smoke@example.com", password: "wrong-password" }),
    });
    const badJson: any = await bad.json();
    check("POST /api/auth/login wrong creds -> generic 401", bad.status === 401 && badJson.error === "Invalid email or password.", `got ${bad.status} ${badJson.error}`);

    const login = await fetch(`${base}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: "https://smit-bootcamp.vercel.app" },
      body: JSON.stringify({ email: "smoke@example.com", password: "smoke-pass-6" }),
    });
    const setCookie = login.headers.getSetCookie().join("; ");
    check("POST /api/auth/login correct -> 200 + smit_session cookie", login.status === 200 && setCookie.includes("smit_session="), `got ${login.status}`);
    check("session cookie HttpOnly", /HttpOnly/i.test(setCookie));
    const cookie = setCookie.split(";")[0];

    const meAuthed = await fetch(`${base}/api/auth/me`, { headers: { Cookie: cookie } });
    const meJson: any = await meAuthed.json();
    check("GET /api/auth/me with cookie -> hr user", meAuthed.status === 200 && meJson.data.role === "hr", `got ${meAuthed.status}`);

    const usersAuthed = await fetch(`${base}/api/users`, { headers: { Cookie: cookie } });
    check("GET /api/users as HR -> 200", usersAuthed.status === 200, `got ${usersAuthed.status}`);

    const corsBad = await fetch(`${base}/api/auth/logout`, { method: "POST", headers: { Cookie: cookie, Origin: "https://evil.example.com" } });
    check("mutation from disallowed Origin -> 403", corsBad.status === 403, `got ${corsBad.status}`);

    const logout = await fetch(`${base}/api/auth/logout`, { method: "POST", headers: { Cookie: cookie } });
    const logoutCookies = logout.headers.getSetCookie().join("; ");
    check("POST /api/auth/logout -> 200 + cookie cleared", logout.status === 200 && /smit_session=;|smit_session=""|Max-Age=0/.test(logoutCookies), `got ${logout.status}`);

    const meAfter = await fetch(`${base}/api/auth/me`, { headers: { Cookie: cookie } });
    check("session revoked after logout -> 401", meAfter.status === 401, `got ${meAfter.status}`);

    const notFound = await fetch(`${base}/api/does-not-exist`);
    check("unknown route -> 404 json", notFound.status === 404);
    const wrongMethod = await fetch(`${base}/api/auth/me`, { method: "DELETE" });
    check("wrong method -> 405", wrongMethod.status === 405, `got ${wrongMethod.status}`);
  } finally {
    server.close();
    await mongo.stop();
  }
  console.log(failures === 0 ? "\nALL SMOKE TESTS PASSED" : `\n${failures} SMOKE TEST(S) FAILED`);
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
