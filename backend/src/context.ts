import { AsyncLocalStorage } from "node:async_hooks";

/** Per-request context carried through the (formerly Next.js) handlers. */
export interface RequestContext {
  /** Cookies parsed from the incoming Cookie header. */
  cookies: Map<string, string>;
  /** Serialized Set-Cookie values queued by cookieStore.set()/delete(). */
  setCookies: string[];
}

export const requestContext = new AsyncLocalStorage<RequestContext>();

export function parseCookieHeader(header: string | undefined): Map<string, string> {
  const map = new Map<string, string>();
  if (!header) return map;
  for (const part of header.split(";")) {
    const eq = part.indexOf("=");
    if (eq === -1) continue;
    const name = part.slice(0, eq).trim();
    if (!name) continue;
    const raw = part.slice(eq + 1).trim();
    try { map.set(name, decodeURIComponent(raw)); } catch { map.set(name, raw); }
  }
  return map;
}
