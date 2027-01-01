import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedPrefixes = ["/hr", "/staff", "/mentor", "/student"];

/**
 * Lightweight route guard: redirects guests to /login when no session cookie exists.
 * Real authorization is always enforced again on the server in every API route.
 */
export function proxy(req: NextRequest) {
  // When the Express backend serves the API (NEXT_PUBLIC_API_URL set), the
  // smit_session cookie lives on the API domain and is not visible here.
  // The client auth guard (DashboardLayout via /api/auth/me) and the API's
  // own 401s enforce access in that mode.
  if (process.env.NEXT_PUBLIC_API_URL) return NextResponse.next();
  const { pathname } = req.nextUrl;
  if (protectedPrefixes.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
    const cookie = req.cookies.get("smit_session");
    if (!cookie) {
      const url = req.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
  }
  return NextResponse.next();
}

export const config = { matcher: ["/hr/:path*", "/staff/:path*", "/mentor/:path*", "/student/:path*"] };
