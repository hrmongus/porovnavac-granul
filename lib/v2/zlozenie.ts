// Zloženie s hodnotením každej zložky pre porovnanie „Granula vs. tvoje krmivo“ na granula.sk.
// Iba to, čo je na etikete a v metodike (bez psa, bez dávky, bez odporúčania).
import { analyze, type AliasMap, type AnalysisResult } from '../scoring/analyze';
import type { Color } from '../scoring/rules';

export interface CompositionItem {
  name: string;          // zložka (názov z databázy zložiek, inak text z etikety)
  label: string;         // presný zápis z etikety bez percenta
  percent: number | null;
  score: number | null;  // 0–100, null = zložku zatiaľ nepoznáme
  color: Color;
  trace: boolean;        // stopové množstvo, na skóre nemá vplyv
}

export interface CompositionView {
  id: number | null;
  brand: string;
  name: string;
  image_url: string | null;
  score: number | null;
  verdict: string | null;
  meat_pct: number | null;
  composition_date: string | null; // dátum, ku ktorému je zloženie overené (YYYY-MM-DD)
  source: string | null;           // doména zdroja zloženia, napr. zooplus.sk
  vet: boolean;                    // veterinárna diéta: bez skóre, zložky bez farieb (seda, score null)
  items: CompositionItem[];
}

function sourceDomain(url: string | null | undefined): string | null {
  if (!url) return null;
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return null; }
}

/** „Čerstvé jahňacie 51 %“ → „Čerstvé jahňacie“. Percento vnútri zátvorky (napr. „z toho jahňacie 5 %“) ostáva. */
export function labelWithoutPercent(raw: string): string {
  let t = raw.replace(/\(\s*\d+(?:[.,]\d+)?\s*%\s*\)/g, ''); // „(4,1 %)“
  t = t.replace(/\(\s*\d+(?:[.,]\d+)?\s*%\s*,\s*/g, '('); // „(20 %, z toho…“ → „(z toho…“
  let out = '';
  let d = 0;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (ch === '(' || ch === '[') d += 1;
    else if (ch === ')' || ch === ']') d = Math.max(0, d - 1);
    if (d === 0) {
      const m = t.slice(i).match(/^\d+(?:[.,]\d+)?\s*%/);
      if (m && (i === 0 || /\s/.test(t[i - 1]))) { i += m[0].length - 1; continue; }
    }
    out += ch;
  }
  out = out.replace(/\s+/g, ' ').replace(/\s+([,)\]])/g, '$1').trim();
  return out.charAt(0).toUpperCase() + out.slice(1);
}

export function compositionView(
  p: { id: number | null; brand: string; name: string; image_url: string | null; composition_raw: string; composition_date?: string | null; source_url?: string | null; vet?: boolean },
  aliases?: AliasMap,
): CompositionView {
  const r: AnalysisResult = analyze(p.composition_raw, aliases);
  const vet = p.vet === true;
  return {
    id: p.id, brand: p.brand, name: p.name, image_url: p.image_url,
    score: vet ? null : r.score, verdict: vet ? null : r.verdict, meat_pct: vet ? null : r.parts?.meat_pct ?? null,
    composition_date: p.composition_date ?? null, source: sourceDomain(p.source_url), vet,
    items: r.items.map((it) => {
      const label = labelWithoutPercent(it.raw);
      return {
        name: it.name ?? label, label, percent: it.percent,
        score: vet ? null : it.score, color: vet ? 'seda' : it.color, trace: it.trace,
      };
    }),
  };
}
