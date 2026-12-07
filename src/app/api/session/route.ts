import { NextRequest, NextResponse } from "next/server";

// This endpoint exists solely to set the user_token cookie on villasbyserene.in.
// It is called from the callback HTML page via a same-origin POST, which
// guarantees the cookie is committed before the browser navigates away.
export async function POST(req: NextRequest) {
  let token: string | undefined;

  try {
    const body = await req.json();
    token = body?.token;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (!token || typeof token !== "string") {
    return NextResponse.json({ error: "Missing token" }, { status: 400 });
  }

  const response = NextResponse.json({ ok: true });

  response.cookies.set("user_token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60, // 7 days in seconds
  });

  return response;
}
