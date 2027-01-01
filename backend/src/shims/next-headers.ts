/**
 * Minimal `next/headers` shim: cookies() backed by the AsyncLocalStorage
 * request context (see ../context.ts). set()/delete() queue serialized
 * Set-Cookie values that the Express adapter appends to the response.
 */
import { requestContext } from "../context";

export interface CookieOptions {
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: "lax" | "strict" | "none" | boolean;
  path?: string;
  expires?: Date;
  maxAge?: number;
  domain?: string;
}

function serialize(name: string, value: string, opts: CookieOptions = {}): string {
  const parts = [`${name}=${encodeURIComponent(value)}`];
  parts.push(`Path=${opts.path ?? "/"}`);
  if (opts.expires) parts.push(`Expires=${opts.expires.toUTCString()}`);
  if (opts.maxAge !== undefined) parts.push(`Max-Age=${opts.maxAge}`);
  if (opts.domain) parts.push(`Domain=${opts.domain}`);
  if (opts.httpOnly) parts.push("HttpOnly");
  if (opts.secure) parts.push("Secure");
  const ss = opts.sameSite;
  if (ss === true) parts.push("SameSite=Strict");
  else if (typeof ss === "string") parts.push(`SameSite=${ss[0].toUpperCase()}${ss.slice(1)}`);
  return parts.join("; ");
}

export async function cookies() {
  const ctx = requestContext.getStore();
  if (!ctx) throw new Error("cookies() called outside a request context");
  return {
    get(name: string) {
      const value = ctx.cookies.get(name);
      return value === undefined ? undefined : { name, value };
    },
    has(name: string) {
      return ctx.cookies.has(name);
    },
    set(name: string, value: string, opts: CookieOptions = {}) {
      ctx.cookies.set(name, value);
      ctx.setCookies.push(serialize(name, value, opts));
    },
    delete(name: string) {
      ctx.cookies.delete(name);
      // Match the attributes the session cookie is set with (cross-site in
      // production) or the browser will not clear it.
      const prod = process.env.NODE_ENV === "production";
      ctx.setCookies.push(
        serialize(name, "", {
          path: "/",
          httpOnly: true,
          secure: prod,
          sameSite: prod ? "none" : "lax",
          expires: new Date(0),
          maxAge: 0,
        }),
      );
    },
  };
}
