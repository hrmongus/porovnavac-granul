import { jsonError, rateLimit, verifyTurnstile } from '@/lib/server/guard';

// Príjemca dopytov od predajcov a výrobcov. Návštevníkom sa nezobrazuje (len na serveri).
const TO = process.env.PARTNER_EMAIL_TO || 'jakub@granula.sk';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return jsonError('Neplatná požiadavka.');
  }
  const name = str(body.name, 120);
  const company = str(body.company, 200);
  const email = str(body.email, 320).toLowerCase();
  const phone = str(body.phone, 40);
  const message = str(body.message, 1900);
  const role = body.role === 'vyrobca' ? 'Výrobca' : 'Predajca / e-shop';
  if (name.length < 2) return jsonError('Napíšte svoje meno.');
  if (company.length < 2) return jsonError('Napíšte názov firmy alebo adresu e-shopu.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return jsonError('Skontrolujte e-mail.');
  if (!(await verifyTurnstile(body.turnstileToken as string | undefined, req))) {
    return jsonError('Overenie proti spamu zlyhalo. Obnovte stránku a skúste to znova.', 403);
  }
  if (!(await rateLimit(req, 'partner', 5))) return jsonError('Príliš veľa správ. Skúste to neskôr.', 429);

  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) {
    console.error('partner: chýba RESEND_API_KEY alebo EMAIL_FROM');
    return jsonError('Správu sa nepodarilo odoslať. Skúste to neskôr.', 500);
  }
  const rows: [string, string][] = [['Typ', role], ['Meno', name], ['Firma / e-shop', company], ['E-mail', email], ['Telefón', phone || '–'], ['Správa', message || '–']];
  const text = ['Nový dopyt z Porovnávača granúl (pridať porovnávač na e-shop):', '', ...rows.map(([k, v]) => `${k}: ${v}`)].join('\n');
  const html = `<div style="max-width:640px;font-family:Barlow,'Segoe UI',Arial,sans-serif;color:#0B1B3A;border-top:4px solid #0047BB;padding:16px 0">
<p style="margin:0 0 12px;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif;font-size:20px;font-weight:700;text-transform:uppercase">Nový dopyt z Porovnávača granúl</p>
<p style="margin:0 0 12px;font-size:14px;color:#4A5670">Pridať porovnávač na e-shop</p>
<table style="font-size:14px;border-collapse:collapse;width:100%">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;border-bottom:1px solid #D5DCEA;color:#4A5670;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:6px 0;border-bottom:1px solid #D5DCEA;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join('')}</table></div>`;
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [TO], reply_to: email, subject: `Porovnávač na e-shop: ${company}`, html, text }),
    });
    if (!r.ok) {
      console.error('partner resend', r.status, await r.text());
      return jsonError('Správu sa nepodarilo odoslať. Skúste to neskôr.', 502);
    }
  } catch (e) {
    console.error('partner resend', e);
    return jsonError('Správu sa nepodarilo odoslať. Skúste to neskôr.', 502);
  }
  return Response.json({ ok: true });
}
