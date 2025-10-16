import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
  function middleware(req) {
    // Admin route protection
    if (req.nextUrl.pathname.startsWith('/admin')) {
      if (req.nextauth.token?.role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/', req.url))
      }
    }
    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Require auth for these routes
        if (req.nextUrl.pathname.startsWith('/admin')) {
          return !!token
        }
        if (req.nextUrl.pathname.startsWith('/checkout')) {
          return !!token
        }
        if (req.nextUrl.pathname.startsWith('/orders')) {
          return !!token
        }
        return true
      },
    },
  }
)

export const config = {
  matcher: ['/admin/:path*', '/checkout/:path*', '/orders/:path*'],
}

