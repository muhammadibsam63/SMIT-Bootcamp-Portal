import express, { type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";
import { routes } from "./routes-registry";
import { NextRequest } from "./shims/next-server";
import { parseCookieHeader, requestContext, type RequestContext } from "./context";
import { isDBConfigured } from "./lib/db";

/**
 * SMIT BOOTCAMP Express API.
 *
 * Every endpoint is the original Next.js route handler (src/app/api/**)
 * mirrored 1:1 under backend/src/routes/** and adapted here: the Express
 * request is converted to a web-standard NextRequest (method, URL, headers,
 * raw body incl. multipart), the exported GET/POST/PATCH/PUT/DELETE handler
 * is called with { params: Promise<...> } exactly as Next.js did, and the
 * returned Response is streamed back including queued Set-Cookie values.
 */

const DEFAULT_ORIGINS = [
  "https://smit-bootcamp.vercel.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
];

export function allowedOrigins(): string[] {
  const extra = (process.env.CORS_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const frontend = process.env.FRONTEND_URL?.trim();
  return Array.from(new Set([...DEFAULT_ORIGINS, ...(frontend ? [frontend] : []), ...extra]));
}

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(
  cors({
    origin(origin, cb) {
      // Non-browser clients (no Origin) are allowed; browsers must match exactly.
      if (!origin || allowedOrigins().includes(origin)) return cb(null, true);
      return cb(null, false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// CSRF defence for the cross-site session cookie (SameSite=None in prod):
// mutations from a browser must carry an allowed Origin.
app.use((req: Request, res: Response, next: NextFunction) => {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();
  const origin = req.headers.origin;
  if (origin && !allowedOrigins().includes(origin)) {
    return res.status(403).json({ success: false, error: "Forbidden origin" });
  }
  return next();
});

app.get("/api/health", (_req: Request, res: Response) => {
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  res.json({
    success: true,
    data: {
      service: "smit-bootcamp-api",
      status: "ok",
      db: {
        configured: isDBConfigured(),
        state: states[mongoose.connection.readyState] ?? "unknown",
      },
      routes: routes.length,
      time: new Date().toISOString(),
    },
  });
});

// Raw body for every route: handlers parse JSON / multipart themselves,
// exactly as they did under Next.js.
const rawBody = express.raw({ type: () => true, limit: "25mb" });

type Handler = (req: NextRequest, ctx: { params: Promise<Record<string, string>> }) => Promise<globalThis.Response>;

function adapt(entry: (typeof routes)[number]) {
  return (req: Request, res: Response) => {
    const handler = entry.module[req.method] as Handler | undefined;
    if (!handler) {
      res.setHeader("Allow", entry.methods.join(", "));
      return res.status(405).json({ success: false, error: "Method not allowed" });
    }
    const ctx: RequestContext = {
      cookies: parseCookieHeader(req.headers.cookie),
      setCookies: [],
    };
    void requestContext.run(ctx, async () => {
      try {
        const proto = (req.headers["x-forwarded-proto"] as string) || req.protocol || "http";
        const host = req.headers.host || "localhost";
        const url = `${proto}://${host}${req.originalUrl}`;
        const headers = new Headers();
        for (const [key, value] of Object.entries(req.headers)) {
          if (value === undefined) continue;
          headers.set(key, Array.isArray(value) ? value.join(", ") : value);
        }
        const body = req.body as Buffer | undefined;
        const hasBody = body !== undefined && body.length > 0 && !["GET", "HEAD"].includes(req.method);
        const nextReq = new NextRequest(url, {
          method: req.method,
          headers,
          body: hasBody ? new Uint8Array(body) : undefined,
        });
        const params = Promise.resolve({ ...req.params } as Record<string, string>);
        const response = await handler(nextReq, { params });

        res.status(response.status);
        response.headers.forEach((value, key) => {
          if (key.toLowerCase() !== "set-cookie") res.setHeader(key, value);
        });
        const setCookies = [
          ...(typeof response.headers.getSetCookie === "function" ? response.headers.getSetCookie() : []),
          ...ctx.setCookies,
        ];
        if (setCookies.length) res.setHeader("Set-Cookie", setCookies);
        const buf = Buffer.from(await response.arrayBuffer());
        if (buf.length) res.send(buf);
        else res.end();
      } catch (err) {
        console.error(`[api] ${req.method} ${req.originalUrl}`, err);
        if (!res.headersSent) {
          res.status(500).json({ success: false, error: "Internal server error" });
        } else {
          res.end();
        }
      }
    });
  };
}

for (const entry of routes) {
  app.all(entry.path, rawBody, adapt(entry));
}

app.use((_req: Request, res: Response) => {
  res.status(404).json({ success: false, error: "Not found" });
});

export default app;
