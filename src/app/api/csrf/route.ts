import { NextResponse } from "next/server";
import { createSignedCsrfToken, CSRF_COOKIE_NAME } from "@/lib/security/csrf";

export async function GET() {
  const token = createSignedCsrfToken();
  const response = NextResponse.json({ csrfToken: token });

  response.cookies.set({
    name: CSRF_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 2, // 2 hours
  });

  return response;
}
