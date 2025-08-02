// import { NextResponse } from 'next/server';
// import jwt from 'jsonwebtoken';

// export function middleware(req) {
//   const token = req.cookies.get('token')?.value;
//   const protectedPaths = ['/dashboard'];

//   if (protectedPaths.includes(req.nextUrl.pathname)) {
//     if (!token) return NextResponse.redirect(new URL('/login', req.url));
//     try {
//       jwt.verify(token, process.env.JWT_SECRET);
//     } catch (err) {
//       return NextResponse.redirect(new URL('/login', req.url));
//     }
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ['/dashboard'],
// };

import { NextResponse } from 'next/server';

export function middleware(req) {
  const token = req.cookies.get('token')?.value;

  const isProtectedRoute = req.nextUrl.pathname.startsWith('/dashboard');

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard'],
};
