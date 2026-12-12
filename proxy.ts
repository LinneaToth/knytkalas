//runs before each request. in earlier versions of next named "middleware.ts"

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

const PUBLIC_ROUTES = new Set([
  "/",
  "/login",
  "/onboarding",
  "/privacy",
  "/terms",
]);

export function proxy(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);
  const pathname = request.nextUrl.pathname;

  if (pathname === "/login" && sessionCookie) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (
    !sessionCookie &&
    !PUBLIC_ROUTES.has(pathname) &&
    !pathname.startsWith("/invite/")
  ) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (pathname === "/dashboard") {
    return NextResponse.redirect(new URL("/dashboard/events", request.url));
  }

  return NextResponse.next();
}

//runs on everything except for api endpoints (better auth), nexts internal files & graphics
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.(?:png|svg|ico)$).*)"],
};
