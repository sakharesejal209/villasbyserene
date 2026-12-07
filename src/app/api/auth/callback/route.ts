import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  const returnUrl = req.nextUrl.searchParams.get("returnUrl") ?? "/";

  // Safety: only allow relative paths — prevent open redirect
  const safeReturn = returnUrl.startsWith("/") ? returnUrl : "/";

  if (!token) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // NextResponse.redirect() + cookies.set() on the same response is unreliable
  // in Next.js App Router — the cookie is not always committed before the redirect.
  // Instead, return a minimal HTML page that immediately calls our session endpoint
  // (same-origin POST) to set the cookie, then redirects to the return URL.
  // This guarantees the cookie is set before the user lands on the page.
  const html = `<!doctype html>
<html>
  <head><meta charset="utf-8" /><title>Signing in…</title></head>
  <body>
    <script>
      fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: ${JSON.stringify(token)} }),
      })
        .then(function(res) {
          if (res.ok) {
            window.location.replace(${JSON.stringify(safeReturn)});
          } else {
            window.location.replace('/');
          }
        })
        .catch(function() {
          window.location.replace('/');
        });
    </script>
    <p style="font-family:sans-serif;padding:2rem">Signing in, please wait…</p>
  </body>
</html>`;

  return new NextResponse(html, {
    status: 200,
    headers: { "Content-Type": "text/html" },
  });
}
