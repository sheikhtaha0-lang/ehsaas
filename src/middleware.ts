import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ALLOWED_API_METHODS = new Set(["GET", "POST", "DELETE", "HEAD", "OPTIONS"]);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Reject path traversal attempts in URLs
  if (pathname.includes("..") || pathname.toLowerCase().includes("%2e%2e")) {
    return new NextResponse(JSON.stringify({ error: "Invalid request path." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Enforce strict HTTP verb allowlist on API routes
  if (pathname.startsWith("/api/") && !ALLOWED_API_METHODS.has(request.method)) {
    return new NextResponse(JSON.stringify({ error: "Method not allowed." }), {
      status: 405,
      headers: { "Content-Type": "application/json", Allow: "GET, POST, DELETE" },
    });
  }

  const response = NextResponse.next();

  // Ensure API responses carrying sensitive workflow statuses are never cached
  if (pathname.startsWith("/api/")) {
    response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
