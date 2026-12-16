import { NextResponse, type NextRequest } from 'next/server';

// Sekcia porovnania zloženia na granula.sk číta dáta z tohto API z inej domény (CORS).
// Povolené sú len weby Granuly: granula.sk a jej náhľady na Verceli (granula-….vercel.app).
const ALLOWED_ORIGIN = /^https:\/\/((www\.)?granula\.sk|granula-[a-z0-9-]+\.vercel\.app)$/;
const PUBLIC_API = /^\/api\/(zlozenie|produkty)(\/|$)/;

// Analyzér sa nemá indexovať vo vyhľadávačoch (docs/ANALYZER_V2.md, bod 1).
export function proxy(req: NextRequest) {
  const origin = req.headers.get('origin');
  const cors = origin && ALLOWED_ORIGIN.test(origin) && PUBLIC_API.test(req.nextUrl.pathname);
  if (cors && req.method === 'OPTIONS') {
    return new NextResponse(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Max-Age': '86400',
        Vary: 'Origin',
      },
    });
  }
  const res = NextResponse.next();
  res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  if (cors) {
    res.headers.set('Access-Control-Allow-Origin', origin);
    res.headers.append('Vary', 'Origin');
  }
  return res;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
