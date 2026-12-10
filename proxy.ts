import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

const PUBLIC_ROUTES = new Set([
  "/",
  "/login",
  "/onboarding",
  "/privacy",
  "/terms",
  "/about",
]);

export async function proxy(request: NextRequest) {
  const session = await getSessionCookie(request);
  const pathname = request.nextUrl.pathname;

  if (pathname === "/login" && session) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (
    !session &&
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

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.(?:png|svg|ico)$).*)"],
};
