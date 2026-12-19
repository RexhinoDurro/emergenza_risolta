import { CHOICE_COOKIE, CHOICE_SECONDS } from '@/lib/ads';

/* Writes the visitor's cookie choice as a cookie of the server's (2026-12-19). A cookie written by a script lasts
   7 days in Safari; this one lasts the 6 months the cookie page promises. Nothing is stored on the server. */
export async function POST(request) {
  const choice = (await request.text()).trim();
  if (choice !== 'granted' && choice !== 'denied') return new Response(null, { status: 400 });
  const secure = (request.headers.get('x-forwarded-proto') || new URL(request.url).protocol).startsWith('https') ? '; Secure' : '';
  return new Response(null, {
    status: 204,
    headers: { 'Set-Cookie': `${CHOICE_COOKIE}=${choice}; Path=/; Max-Age=${CHOICE_SECONDS}; SameSite=Lax${secure}`, 'Cache-Control': 'no-store' }
  });
}
