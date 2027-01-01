/**
 * API base URL switch.
 *
 * When NEXT_PUBLIC_API_URL is set (e.g. https://smit-bootcamp-api.vercel.app),
 * every /api/* call goes to the Express backend in backend/. When it is unset,
 * calls stay same-origin and use the built-in Next.js route handlers, which
 * run identical handler code. This lets the frontend flip to Express with one
 * env var — and flip back just as fast — with no code change.
 */
export const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");

export function apiUrl(path: string): string {
  if (!API_BASE) return path;
  if (/^https?:\/\//.test(path)) return path;
  return `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;
}
