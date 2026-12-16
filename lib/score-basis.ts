// Server-only pomocníci pre výsledok (ťahajú pravidlá hodnotenia, preto nie v lib/result.ts, ktorý používa aj klient).
import { verdictOf, type AnalysisResult } from './scoring/analyze';

/** Pásmo skóre vždy podľa aktuálneho znenia (staršie uložené analýzy majú v `verdict` starý text). */
export function verdictText(score: number | null): string | null {
  return score === null ? null : verdictOf(score);
}

const lowerFirst = (s: string) => s.charAt(0).toLocaleLowerCase('sk') + s.slice(1);
const cleanName = (raw: string) => raw.replace(/\s*\(?\s*\d+(?:[.,]\d+)?\s*%\s*\)?/g, '').replace(/\s+/g, ' ').trim();

/** Overiteľné fakty zo zloženia, na ktorých skóre stojí (bez hodnotiacich prívlastkov). */
export function scoreBasis(r: AnalysisResult): string[] {
  const out: string[] = [];
  const scored = r.items.filter((it) => it.score !== null);
  const first = scored[0];
  if (first) out.push(`Na 1. mieste zloženia je ${lowerFirst(first.name ?? cleanName(first.raw))}.`);
  const redTop = scored.slice(0, 5).find((it) => it.color === 'cervena');
  if (redTop && r.caps.some((c) => c.includes('max. 49'))) {
    out.push(`Na ${redTop.position}. mieste je ${lowerFirst(redTop.name ?? cleanName(redTop.raw))} (červená zložka), preto je skóre najviac 49.`);
  }
  if (r.caps.some((c) => c.includes('max. 69'))) out.push('Obsahuje umelé farbivo, syntetický konzervant alebo cukor, preto je skóre najviac 69.');
  if (r.parts) out.push(r.parts.meat_pct === null ? 'Výrobca neuvádza percentá mäsa.' : `Mäso tvorí odhadom ${r.parts.meat_pct} % granúl.`);
  return out;
}
