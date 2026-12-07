import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";

export async function POST(req: NextRequest) {
  // Notify backend (best-effort — for any future server-side cleanup)
  await fetch(`${API_BASE_URL}/auth/logout`, {
    method: "POST",
  }).catch(() => {});

  const response = NextResponse.json({ message: "Logged out successfully" });

  // Clear cookie on villasbyserene.in — must match exact attributes used when setting
  response.cookies.set("user_token", "", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  return response;
}
