import { NextResponse } from "next/server";

export function proxy(request: Request) {
  const { pathname } = new URL(request.url);

  const protectedPaths = ["/admin"];
  const isProtected = protectedPaths.some(path => pathname.startsWith(path));

  if (isProtected && pathname !== "/admin/login") {
    const authCookie = request.headers
      .get("cookie")
      ?.split(";")
      .find(c => c.trim().startsWith("supabase-auth-token="));

    if (!authCookie && !pathname.includes("/api/")) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
