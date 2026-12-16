import { publicClient } from '@/lib/data';
import { jsonError, rateLimit, verifyTurnstile } from '@/lib/server/guard';

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return jsonError('Neplatná požiadavka.');
  }
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 320) || null : null;
  const analysisId = typeof body.analysisId === 'string' && /^[0-9a-f-]{36}$/i.test(body.analysisId) ? body.analysisId : null;
  const productId = typeof body.productId === 'number' && Number.isInteger(body.productId) && body.productId > 0 ? body.productId : null;
  const manufacturer = body.manufacturer === true;
  if (manufacturer && !email) return jsonError('Napíšte e-mail, aby sme vám mohli odpovedať.');
  if (message.length < 5) return jsonError('Popíš chybu (aspoň pár slov).');
  if (message.length > 1900) return jsonError('Text je príliš dlhý.');
  if (!(await verifyTurnstile(body.turnstileToken as string | undefined, req))) {
    return jsonError('Overenie proti spamu zlyhalo. Obnov stránku a skús to znova.', 403);
  }
  if (!(await rateLimit(req, 'nahlasit', 5))) return jsonError('Príliš veľa hlásení. Skús to neskôr.', 429);

  // Zápis s verejným kľúčom – RLS povoľuje len vloženie nového hlásenia.
  const { error } = await publicClient().from('error_reports').insert({
    message: [manufacturer ? '[výrobca]' : '', productId ? `[produkt ${productId}]` : '', analysisId ? `[analýza ${analysisId}]` : '', message].filter(Boolean).join(' '),
    email,
  });
  if (error) {
    console.error('error_reports insert', error.message);
    return jsonError('Hlásenie sa nepodarilo odoslať. Skús to znova.', 500);
  }
  return Response.json({ ok: true });
}
