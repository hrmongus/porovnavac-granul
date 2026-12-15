// Vercel Cron (vercel.json): každý pondelok 6:00 UTC pošle na info@granula.sk frontu na doplnenie.
// Rovnaká úloha ako netlify/functions/tyzdenny-prehlad.mts; po prechode na Vercel treba Netlify vypnúť, inak príde e-mail 2×.
// Vercel posiela hlavičku Authorization: Bearer <CRON_SECRET>, ak je CRON_SECRET nastavený v projekte.
import { sendDigest } from '@/lib/digest';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) {
    return new Response('Unauthorized', { status: 401 });
  }
  try {
    const status = await sendDigest(process.env);
    console.log('tyzdenny-prehlad:', status);
    return new Response(status);
  } catch (e) {
    console.error('tyzdenny-prehlad zlyhal:', e);
    return new Response('chyba', { status: 500 });
  }
}
