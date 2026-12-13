import { NextResponse, type NextRequest } from 'next/server';
import { bearerIsValid } from './lib/auth/jwt-edge';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/ping')) {
    return new NextResponse('pong', { status: 200 });
  }

  if (pathname.startsWith('/api/chat') || pathname.startsWith('/api/history') || pathname.startsWith('/api/document') || pathname.startsWith('/api/files') || pathname.startsWith('/api/vote') || pathname.startsWith('/api/suggestions')) {
    const header = request.headers.get('authorization') || '';
    const token = header.startsWith('Bearer ') ? header.slice('Bearer '.length) : '';
    if (!(await bearerIsValid(token))) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  if (pathname === '/login' || pathname === '/register') {
    return NextResponse.redirect(new URL('/user/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/',
    '/chat/:path*',
    '/api/:path*',
    '/login',
    '/register',
    '/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};
