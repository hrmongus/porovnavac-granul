import 'server-only';
import { chipText, sensitivityNote, type StoredResult } from '@/lib/result';
import { colorOf } from '@/lib/scoring/rules';
import { verdictText } from '@/lib/score-basis';
import { signToken } from './tokens';
import { displayName } from '@/lib/product-name';

// Vizuál „Prístroj“ (app/globals.css): biely podklad, kobalt #0047BB, oranžová #FF6900, atrament #0B1B3A,
// Barlow Condensed na nadpisy, čísla a štítky. Semafor rovnaký ako na webe.
const BG: Record<string, string> = {
  zelena: '#2E9D57', zlta: '#F5C518', oranzova: '#C77412', cervena: '#C8322B', seda: '#B8BFCC',
};
const FG: Record<string, string> = {
  zelena: '#FFFFFF', zlta: '#0B1B3A', oranzova: '#0B1B3A', cervena: '#FFFFFF', seda: '#0B1B3A',
};
const INK = '#0B1B3A';
const MUTED = '#4A5670';
const KOBALT = '#0047BB';
const ORANZ = '#FF6900';
const TINT = '#F1F4FA';
const LINE = '#D5DCEA';
const FONT = "Barlow,'Segoe UI',Arial,Helvetica,sans-serif";
const COND = "'Barlow Condensed','Arial Narrow',Arial,Helvetica,sans-serif";
const chip = (color: string, text: string) =>
  `<span style="display:inline-block;padding:4px 8px;background:${BG[color]};color:${FG[color]};font-family:${COND};font-weight:600;font-size:13px;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap">${text}</span>`;
const eyebrow = (text: string) =>
  `<p style="margin:0 0 8px;font-family:${COND};font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:${KOBALT}"><span style="display:inline-block;width:16px;height:7px;background:${ORANZ};margin-right:8px;vertical-align:middle"></span>${text}</p>`;
/** Stupnica 0–100 ako v prístroji: vyplnená časť vo farbe semaforu, zvyšok svetlý, ručička v oranžovej. */
const gauge = (value: number, color: string, height = 10) => {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  const fill = v > 0 ? `<td width="${v}%" style="background:${BG[color]};height:${height}px;font-size:0;line-height:0">&nbsp;</td>` : '';
  const needle = `<td width="3" style="background:${ORANZ};height:${height}px;font-size:0;line-height:0">&nbsp;</td>`;
  const rest = v < 100 ? `<td style="background:${TINT};border:1px solid ${LINE};border-left:0;height:${height - 2}px;font-size:0;line-height:0">&nbsp;</td>` : '';
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;table-layout:auto"><tr style="vertical-align:middle">${fill}${needle}${rest}</tr></table>`;
};
const button = (href: string, text: string, kind: 'kobalt' | 'oranz') =>
  `<a href="${href}" style="display:inline-block;background:${kind === 'kobalt' ? KOBALT : ORANZ};color:${kind === 'kobalt' ? '#FFFFFF' : '#000000'};padding:14px 24px;font-family:${COND};font-size:18px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;text-decoration:none">${text}</a>`;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function appUrl(): string {
  return (process.env.APP_URL ?? 'http://localhost:3000').replace(/\/$/, '');
}

interface Args {
  to: string;
  dogName: string | null;
  analysisId: string;
  leadId: string;
  consentGiven: boolean;
  result: StoredResult;
  orderUrl: string; // konfigurátor na granula.sk (s ?kviz=<id>, ak sa podarilo uložiť odpovede)
  footerUrl: string; // to isté s utm_content=paticka
}

export function buildResultEmail({ dogName, analysisId, leadId, consentGiven, result, orderUrl, footerUrl }: Omit<Args, 'to'>) {
  const base = appUrl();
  const link = `${base}/vysledok/${analysisId}`;
  const td = `padding:14px 0;border-bottom:1px solid ${LINE};vertical-align:top`;
  const rows = result.items.map((it) => {
    const note = sensitivityNote(it.sensitivity, it.explanation);
    return `<tr>
      <td width="34" style="${td};font-family:${COND};font-size:20px;font-weight:700;color:${KOBALT}">${it.position}.</td>
      <td style="${td};padding-right:12px">
        <div style="font-weight:700;color:${INK}">${esc(it.raw)}</div>${it.name ? `<div style="color:${MUTED};font-size:13px">${esc(it.name)}</div>` : ''}
        <div style="margin-top:6px;font-size:14px;color:${INK}">${esc(it.explanation)}${note ? ` ${esc(note)}` : ''}</div>
      </td>
      <td style="${td};text-align:right">${chip(it.color, esc(chipText(it.color, it.score)))}</td></tr>`;
  }).join('');

  const scoreBlock = result.score === null
    ? `<p style="margin:0;font-size:15px;color:${INK}">Skóre sa nedalo vypočítať, žiadnu zložku zatiaľ nepoznáme.</p>`
    : `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr>
        <td width="1%" style="white-space:nowrap;vertical-align:bottom;padding-right:16px"><span style="font-family:${COND};font-size:64px;font-weight:700;line-height:.9;color:${INK}">${result.score}</span><span style="font-family:${COND};font-size:22px;font-weight:600;color:${MUTED}">/100</span></td>
        <td style="vertical-align:bottom;padding-bottom:4px">
          <div style="font-family:${COND};font-size:22px;font-weight:700;text-transform:uppercase;letter-spacing:.02em;color:${INK};line-height:1.1">${esc(verdictText(result.score) ?? '')}</div>
          <div style="font-size:12px;color:${MUTED}">skóre zloženia podľa našej metodiky</div>
        </td></tr></table>
      <div style="margin-top:12px">${gauge(result.score, colorOf(result.score), 12)}</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-top:4px;font-family:${COND};font-size:12px;color:${MUTED}"><tr><td>0</td><td align="center">50</td><td align="right">100</td></tr></table>`;
  const caps = result.caps.length ? `<p style="margin:14px 0 0;font-size:13px;color:${MUTED}">Uplatnené obmedzenia: ${result.caps.map(esc).join('; ')}.</p>` : '';
  // Analyzér 2.0: ako sedí psovi, dávka, hlavné zistenia, ukazovatele
  const fit = result.fit && typeof result.fit.score === 'number' ? `<div style="background:${TINT};border-left:4px solid ${KOBALT};padding:14px 16px;margin:20px 0 0">
      <p style="margin:0 0 6px;font-family:${COND};font-size:18px;font-weight:700;text-transform:uppercase;letter-spacing:.03em;color:${INK}">Ako sa hodí${dogName ? ` pre psa ${esc(dogName)}` : ''}: <span style="color:${KOBALT}">${result.fit.score}/100</span> · ${esc(result.fit.title)}</p>
      ${result.fit.reasons.map((x) => `<div style="font-size:14px;color:${INK};margin:2px 0"><b>${x.info ? 'Info' : x.cap !== undefined ? 'Nehodí sa' : 'Pozor'}:</b> ${esc(x.text)}</div>`).join('')}
      ${result.dose ? `<p style="margin:8px 0 0;font-size:14px;color:${INK}"><strong>Odporúčaná dávka: cca ${result.dose.grams} g denne</strong> (odhad). Začni touto dávkou a podľa váhy dolaď o ±10 %.</p>` : ''}
      ${result.fit.vetNote ? `<p style="margin:6px 0 0;font-size:12px;color:${MUTED}">Nie je to veterinárna rada.</p>` : ''}
    </div>` : '';
  const mark = (good: boolean) => `<td width="22" style="vertical-align:top;padding:7px 0 0"><span style="display:inline-block;width:12px;height:6px;background:${good ? BG.zelena : BG.cervena}"></span></td>`;
  const finds = result.findings && (result.findings.good.length + result.findings.bad.length) ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:18px 0 0;font-size:14px;color:${INK}">
      ${result.findings.good.map((t) => `<tr>${mark(true)}<td style="padding:2px 0">${esc(t)}</td></tr>`).join('')}
      ${result.findings.bad.map((t) => `<tr>${mark(false)}<td style="padding:2px 0">${esc(t)}</td></tr>`).join('')}
    </table>` : '';
  const inds = result.indicators?.length ? `<div style="margin:22px 0 0">${eyebrow('Ukazovatele')}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
      ${result.indicators.map((i) => `<tr>
        <td style="padding:8px 12px 8px 0;font-family:${COND};font-size:17px;font-weight:600;color:${INK};white-space:nowrap" width="1%">${esc(i.label)}</td>
        <td style="padding:8px 12px 8px 0">${gauge(i.points, colorOf(i.points), 8)}</td>
        <td style="padding:8px 0;text-align:right" width="1%">${chip(colorOf(i.points), esc(i.word))}</td></tr>`).join('')}
      </table></div>` : '';

  const g = result.granula;
  // bod 9.1: odporúča sa len receptúra Granula so „hodí sa“ 100/100; ak sa krmivo hodí na 100 alebo žiadna nemá 100, nič
  const boxStart = `<div style="margin-top:16px;padding:20px;background:#FFFFFF;border:2px solid ${ORANZ}">
      <p style="margin:0 0 10px"><span style="display:inline-block;background:${ORANZ};color:#000;font-family:${COND};font-weight:700;font-style:italic;font-size:16px;letter-spacing:.04em;padding:4px 10px">GRANULA!</span> <span style="display:inline-block;vertical-align:middle;margin-left:6px;padding:3px 7px;background:${TINT};color:${KOBALT};font-family:${COND};font-size:12px;font-weight:600;letter-spacing:.1em">NÁŠ PRODUKT</span></p>`;
  const disclosure = `<p style="margin:0 0 12px;font-size:12px;color:${MUTED}">Porovnávač prevádzkuje Granula. Naše receptúry hodnotíme rovnakou verejnou metodikou ako všetky ostatné.</p>`;
  const cell = `padding:7px 8px;border-bottom:1px solid ${LINE}`;
  const head = `padding:7px 8px;border-bottom:2px solid ${KOBALT};font-family:${COND};font-size:14px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${INK}`;
  const granulaBox = !g || !g.mode || g.mode === 'none' ? ''
    : g.mode === 'fits' ? (g.recipeId ? `${boxStart}${disclosure}<p style="margin:0 0 14px;color:${INK}">Tieto granule sa tvojmu psovi hodia na 100 %.</p>${button(esc(orderUrl), 'Objednať na granula.sk →', 'oranz')}</div>` : '')
    : `${boxStart}
      <p style="margin:0 0 4px;font-family:${COND};font-size:22px;font-weight:700;text-transform:uppercase;color:${INK}">Granule na mieru</p>
      ${disclosure}
      <p style="margin:0 0 6px;color:${INK}"><strong>Granula ${esc(g.name ?? '')}</strong>, ${g.better ? 'hodí sa lepšie a má aj vyššie skóre zloženia' : 'granule vyskladané podľa potrieb tvojho psa'}.</p>
      ${g.why ? `<p style="margin:0 0 4px;font-size:13px;color:${INK}">${esc(g.why)}</p>` : ''}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px;color:${INK};margin:12px 0">
        <tr><td style="${head}"></td><td style="${head}">Hodnotené krmivo</td><td style="${head};color:${ORANZ}">Granula</td></tr>
        <tr><td style="${cell}">Skóre zloženia</td><td style="${cell}">${result.score ?? '–'}/100</td><td style="${cell};font-weight:700">${g.score ?? '–'}/100</td></tr>
        <tr><td style="${cell}">Hodí sa</td><td style="${cell}">${result.fit?.score ?? '–'}/100</td><td style="${cell};font-weight:700">${g.fit?.score ?? '–'}/100</td></tr>
        <tr><td style="${cell}">Mäso</td><td style="${cell}">${result.parts?.meat_pct != null ? `${result.parts.meat_pct} %` : 'neuvádza'}</td><td style="${cell};font-weight:700">${g.meat_pct != null ? `${g.meat_pct} %` : 'neuvádza'}</td></tr>
        <tr><td style="${cell}">Dávka denne</td><td style="${cell}">${result.dose ? `cca ${result.dose.grams} g` : '–'}</td><td style="${cell};font-weight:700">cca ${g.grams} g</td></tr>
      </table>
      ${g.pricePerDay != null ? `<p style="margin:0 0 14px;font-size:13px;color:${INK}">Cca ${g.pricePerDay.toFixed(2).replace('.', ',')} € na deň (vrece ${esc(g.bagLabel ?? '')}, s mesačným predplatným).</p>` : ''}
      ${button(esc(orderUrl), 'Objednať granule na mieru →', 'oranz')}</div>`;

  // bod 9.1, časť 5: nenápadný riadok, ak nie je zobrazený blok Granula
  const footer = granulaBox ? '' : `<p style="margin:16px 0 0;font-size:12px;color:${MUTED}">Granula (náš produkt): granule vyskladané na mieru pre každého psa. <a style="color:${KOBALT};font-weight:600" href="${esc(footerUrl)}">Pozri, čo by sme vybrali pre tvojho psa →</a></p>`;

  const consentBox = consentGiven
    ? `<p style="margin:16px 0 0;font-size:12px;color:${MUTED}">Novinky od Granuly už nechceš dostávať? <a style="color:${KOBALT}" href="${base}/suhlas?akcia=odvolat&t=${signToken('revoke', leadId)}">Odvolať súhlas</a>.</p>`
    : `<p style="margin:16px 0 0;font-size:13px;color:${MUTED}">Ak chceš od Granuly dostávať aj novinky a ponuky, súhlas môžeš potvrdiť tu: <a style="color:${KOBALT}" href="${base}/suhlas?akcia=potvrdit&t=${signToken('consent', leadId)}">Potvrdiť súhlas</a>. Bez neho ti iné správy neposielame.</p>`;

  const html = `<!doctype html><html lang="sk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only">
  <link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;600;700&family=Barlow+Condensed:wght@600;700&display=swap" rel="stylesheet"></head>
  <body style="margin:0;background:${TINT};font-family:${FONT};color:${INK};line-height:1.5">
  <div style="max-width:640px;margin:0 auto;padding:24px 12px">
    <div style="background:#FFFFFF;border-bottom:2px solid ${KOBALT};padding:16px 24px">
      <a href="${base}" style="text-decoration:none;color:${INK}"><table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr>
        <td style="padding-right:12px;vertical-align:middle"><img src="${base}/email/logo.png" width="36" height="36" alt="" style="display:block;border:0"></td>
        <td style="vertical-align:middle"><div style="font-family:${COND};font-size:20px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;line-height:1;color:${INK}">Porovnávač granúl</div><div style="font-size:12px;color:${MUTED};margin-top:3px">nástroj od Granula.sk</div></td>
      </tr></table></a>
    </div>
    <div style="background:#FFFFFF;padding:24px">
      ${eyebrow('Rozbor zloženia')}
      <h1 style="margin:0 0 20px;font-family:${COND};font-size:34px;font-weight:700;line-height:1.02;text-transform:uppercase;color:${INK}">${result.product ? esc(displayName(result.product.brand, result.product.name)) : 'Tvoje krmivo'}${dogName ? ` <span style="color:${KOBALT}">pre ${esc(dogName)}</span>` : ''}</h1>
      ${scoreBlock}
      ${fit}${finds}${inds}${caps}
      <p style="margin:24px 0">${button(link, 'Otvoriť celý rozbor →', 'kobalt')}</p>
      ${eyebrow('Zložky v poradí ako na obale')}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:15px;border-top:2px solid ${KOBALT}">${rows}</table>
      <p style="font-size:13px;color:${MUTED};margin:18px 0 0">Hodnotíme iba text zloženia podľa verejnej <a style="color:${KOBALT};font-weight:600" href="${base}/metodika">metodiky</a> (verzia ${esc(result.methodology_version)}). Farba je vždy doplnená textom a číslom.</p>
    </div>
    ${granulaBox}${footer}
    ${consentBox}
    <div style="background:${KOBALT};color:#C9D7F2;padding:18px 24px;margin-top:20px;font-size:12px">
      <div style="font-family:${COND};font-size:15px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#FFFFFF">Porovnávač granúl · nástroj od Granula.sk</div>
      <div style="margin-top:6px">Porovnávač prevádzkuje Granula. Hodnotí iba text zloženia podľa rovnakých pravidiel pre všetky krmivá vrátane našich.</div>
      <div style="margin-top:6px">Spark Link, s. r. o. (Granula) · IČO 55615597 · Lermontovova 911/3, 811 05 Bratislava</div>
    </div>
  </div></body></html>`;

  const text = [
    `Rozbor zloženia${dogName ? ` pre ${dogName}` : ''}`,
    result.score === null ? 'Skóre sa nedalo vypočítať.' : `${verdictText(result.score)} ${result.score}/100 (podľa našej metodiky)`,
    result.fit ? `${result.fit.title}: ${result.fit.reasons.map((x) => x.text).join(' ')}` : '',
    result.dose ? `Odporúčaná dávka: cca ${result.dose.grams} g denne (odhad).` : '',
    ...(result.findings ? [...result.findings.good.map((t) => `+ ${t}`), ...result.findings.bad.map((t) => `- ${t}`)] : []),
    `Trvalý odkaz: ${link}`,
    '',
    ...result.items.map((it) => `${it.position}. ${it.raw} – ${chipText(it.color, it.score)}\n   ${it.explanation}`),
    '',
    'Od prevádzkovateľa: Granula – https://granula.sk',
  ].join('\n');

  return { subject: result.score === null ? 'Rozbor zloženia granúl' : `Rozbor zloženia granúl: ${result.score}/100`, html, text };
}

/** Odošle e-mail cez Resend. Vráti false, ak služba nie je nastavená alebo zlyhá. */
export async function sendResultEmail(args: Args): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) {
    console.warn('sendResultEmail: chýba RESEND_API_KEY alebo EMAIL_FROM, e-mail sa neodoslal');
    return false;
  }
  const { subject, html, text } = buildResultEmail(args);
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [args.to], subject, html, text }),
    });
    if (!r.ok) console.error('resend', r.status, await r.text());
    return r.ok;
  } catch (e) {
    console.error('resend', e);
    return false;
  }
}
