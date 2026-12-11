import { NextResponse, type NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const allowedOrigin = process.env.HOPLIAS_GUI_ORIGIN || 'http://localhost:3001';

function withCors(response: NextResponse) {
  response.headers.set('Access-Control-Allow-Origin', allowedOrigin);
  response.headers.set('Access-Control-Allow-Headers', 'Authorization, Content-Type');
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  return response;
}

async function bearerIsValid(request: NextRequest) {
  const header = request.headers.get('authorization') || '';
  if (!header.startsWith('Bearer ')) return false;
  const secret = process.env.JWT_SIGNATURE_TOKEN;
  if (!secret) return false;
  try {
    await jwtVerify(header.slice('Bearer '.length), new TextEncoder().encode(secret));
    return true;
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (request.method === 'OPTIONS') {
    return withCors(new NextResponse(null, { status: 204 }));
  }

  if (pathname.startsWith('/ping')) {
    return withCors(new NextResponse('pong', { status: 200 }));
  }

  if (pathname.startsWith('/api/')) {
    if (!(await bearerIsValid(request))) {
      return withCors(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }));
    }
    return withCors(NextResponse.next());
  }

  if (pathname === '/login' || pathname === '/register') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/',
    '/chat/:id',
    '/api/:path*',
    '/login',
    '/register',
    '/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};
