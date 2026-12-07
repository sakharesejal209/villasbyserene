"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// This page lives at /auth/callback.
// The backend redirects here after Google OAuth with the JWT in the URL hash:
//   /auth/callback#token=<jwt>&returnUrl=%2Fbooking%2F...
//
// Hash fragments are never sent to the server and never logged — safe to carry the token.
// This page reads the token, saves it to localStorage, then navigates to returnUrl.
export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash.slice(1); // remove leading #
    const params = new URLSearchParams(hash);
    const token = params.get("token");
    const returnUrl = params.get("returnUrl") ?? "/";

    // Safety: only navigate to relative paths
    const safeReturn = returnUrl.startsWith("/") ? returnUrl : "/";

    if (token) {
      localStorage.setItem("token", token);
    }

    // Replace so the user can't go back to this page via the browser back button
    window.location.replace(safeReturn);
  }, [router]);

  return (
    <p style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      Signing in, please wait…
    </p>
  );
}
