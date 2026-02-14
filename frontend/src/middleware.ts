import { NextRequest, NextResponse } from 'next/server';

const protectedPaths = ['/report', '/triage', '/governance', '/incidents', '/account'];

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  if (protectedPaths.some((p) => path.startsWith(p))) {
    const userCookie = req.cookies.get('hfhope_user')?.value;
    if (!userCookie) return NextResponse.redirect(new URL('/login', req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ['/report/:path*', '/triage/:path*', '/governance/:path*', '/incidents/:path*', '/account'] };
