/**
 * Minimal `next/server` shim for the Express backend.
 * The route handlers were written against NextRequest/NextResponse, which are
 * thin wrappers over the web-standard Request/Response. This shim provides the
 * exact surface the handlers use (req.json(), req.formData(), req.url,
 * req.headers.get(), NextResponse.json()) so handler code stays byte-identical
 * to the frontend originals — parity by construction.
 */
export class NextRequest extends Request {
  get nextUrl(): URL {
    return new URL(this.url);
  }
}

export class NextResponse extends Response {
  static json(body: unknown, init?: ResponseInit): NextResponse {
    const headers = new Headers(init?.headers);
    if (!headers.has("content-type")) headers.set("content-type", "application/json");
    return new NextResponse(JSON.stringify(body), { ...init, headers });
  }
}
