import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  const returnUrl = req.nextUrl.searchParams.get("returnUrl") ?? "/";

  // Safety: only allow relative paths — prevent open redirect
  const safeReturn = returnUrl.startsWith("/") ? returnUrl : "/";

  if (!token) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  const response = NextResponse.redirect(new URL(safeReturn, req.url));

  // Set cookie on villasbyserene.in (the frontend domain).
  // SameSite=lax works here because this is a same-domain route —
  // the cookie is set by Next.js, not by the Render backend.
  // This is what iOS WebKit requires: cookies must be set by the
  // domain that will subsequently read them.
  response.cookies.set("user_token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60, // 7 days in seconds
  });

  return response;
}
