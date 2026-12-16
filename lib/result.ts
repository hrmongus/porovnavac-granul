import type { AnalysisResult } from './scoring/analyze';
import type { Color } from './scoring/rules';
import type { Fit, Indicator } from './v2/report';
import type { GranulaPick } from './v2/granula';

/** Uložený výsledok (analyses.result). Polia z analyzéra 2.0 sú voliteľné kvôli starším analýzam. */
export interface StoredResult extends AnalysisResult {
  percentile: number | null; // „lepšie ako X % granúl“
  market_count: number;
  product?: { brand: string; name: string; composition_date: string | null; source: string | null; image_url?: string | null } | null;
  fit?: Fit;
  granula?: GranulaPick;
  dose?: { grams: number; estimatedEnergy: boolean } | null;
  findings?: { good: string[]; bad: string[] };
  indicators?: Indicator[];
  carbs?: number | null;
  market_meat_median?: number | null;
  vet?: boolean; // veterinárna diéta: bez skóre, vhodnosti a dávky, zložky bez farieb
}

export const COLOR_NAME: Record<Color, string> = {
  zelena: 'Zelená',
  zlta: 'Žltá',
  oranzova: 'Oranžová',
  cervena: 'Červená',
  seda: 'Šedá',
};

/** Text štítku – farba nikdy nie je jediná informácia, napr. „Zelená · 100“. */
export function chipText(color: Color, score: number | null): string {
  return score === null ? `${COLOR_NAME[color]} · neznáma` : `${COLOR_NAME[color]} · ${score}`;
}

export const COLOR_LEGEND: { color: Color; range: string; text: string }[] = [
  { color: 'zelena', range: '90–100', text: 'Konkrétne pomenovaná surovina so známym pôvodom' },
  { color: 'zlta', range: '70–89', text: 'Dobrá surovina s výhradou (napr. kuracie, obilnina)' },
  { color: 'oranzova', range: '50–69', text: 'Lacnejšie plnivo, frakcia alebo škrob, alebo chýba pôvod' },
  { color: 'cervena', range: '0–49', text: 'Neuvedený pôvod, umelá prísada alebo spracovaná náhrada mäsa (múčka, strukoviny)' },
  { color: 'seda', range: '–', text: 'Zložku zatiaľ nepoznáme; nehodnotí sa a doplníme ju' },
];

export function sensitivityNote(s: string | null, explanation?: string | null): string | null {
  if (explanation && /alerg/i.test(explanation)) return null; // vysvetlenie to už uvádza
  if (s === 'kuracie') return 'Patrí medzi častejšie alergény.';
  return null;
}

