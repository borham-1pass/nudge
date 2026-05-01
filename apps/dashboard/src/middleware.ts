import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_PATHS = ['/login']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get('nudge_token')?.value

  // Allow public paths
  if (PUBLIC_PATHS.some(p => pathname.startsWith(p))) {
    // If already logged in (cookie set), redirect to dashboard
    if (token) return NextResponse.redirect(new URL('/', request.url))
    return NextResponse.next()
  }

  // For all other paths, if no cookie, redirect to login
  // Note: we use localStorage for the actual token; the cookie is set client-side
  // as a signal for the middleware. If no cookie, let the client-side guard handle it.
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
