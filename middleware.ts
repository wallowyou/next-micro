import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ALLOWED_ORIGIN = "http://localhost:5777";

function withCors(res: NextResponse) {
  res.headers.set("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
  res.headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH, OPTIONS");
  res.headers.set("Access-Control-Allow-Headers", "X-Requested-With, Content-Type, Authorization");
  res.headers.set("Access-Control-Allow-Credentials", "true");
  return res;
}

export function middleware(req: NextRequest) {
  // Ensure CORS headers on all responses (including redirects and OPTIONS).
  if (req.method === "OPTIONS") {
    const preflight = new NextResponse(null, { status: 204 });
    return withCors(preflight);
  }

  const { pathname } = req.nextUrl;
  const isInstalled = req.cookies.get("appInstalled")?.value === "1";

  if (
    !isInstalled &&
    (pathname === "/" || pathname === "/apps" || pathname.startsWith("/apps/"))
  ) {
    const url = req.nextUrl.clone();
    url.pathname = "/install";
    return withCors(NextResponse.redirect(url));
  }

  const res =
    pathname === "/" ? NextResponse.rewrite(new URL("/apps", req.url)) : NextResponse.next();

  return withCors(res);
}

export const config = {
  matcher: "/:path*",
};
