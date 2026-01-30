import { NextResponse } from 'next/server';

export const config = {
  matcher: '/:path*',
};

export default async function middleware(req) {
  const url = req.nextUrl.clone();
  
  // The specific Facebook domain and path
  const targetHost = 'www.facebook.com';
  const profilePath = '/waleed.H.saiedEE';

  const currentHost = req.headers.get('host');
  
  // Loop protection: Don't run on internal Vercel files
  if (url.pathname.startsWith('/_next') || url.pathname.includes('/api/')) {
    return NextResponse.next();
  }

  // Update target URL
  url.hostname = targetHost;
  url.protocol = 'https';
  url.port = '';
  
  // If the user visits the root '/', show your profile
  if (url.pathname === '/') {
    url.pathname = profilePath;
  }

  const requestHeaders = new Headers(req.headers);
  
  // Spoof headers to make Facebook think the request is direct
  requestHeaders.set('host', targetHost);
  requestHeaders.set('origin', `https://${targetHost}`);
  requestHeaders.set('referer', `https://${targetHost}/`);
  requestHeaders.set('User-Agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

  return NextResponse.rewrite(url, {
    request: {
      headers: requestHeaders,
    },
  });
}
