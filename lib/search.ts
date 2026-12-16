// Vyhľadávanie krmív podľa značky a názvu – rovnaká logika v prehliadači aj na serveri.

/** Text na vyhľadávanie: malé písmená, bez diakritiky a interpunkcie. */
export function normalizeSearch(s: string): string {
  return s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/['’`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

/** Text na vyhľadávanie krmiva. Pro Plan je značka Puriny, takže sa nájde aj pod „Purina“. */
export function catalogSearchText(brand: string, name: string): string {
  const alias = /^pro plan/i.test(brand) && !/purina/i.test(name) ? ' purina' : '';
  return normalizeSearch(`${brand} ${name}${alias}`);
}

/** Ako dobre sedí značka + názov s hľadaným textom (bez ohľadu na značku). */
function relevance(text: string, query: string, tokens: string[]): number {
  let score = 0;
  const at = text.indexOf(query);
  if (at === 0) score += 150;                            // celý text na začiatku
  else if (at > 0 && text[at - 1] === ' ') score += 100; // celý text od začiatku slova
  else if (at > 0) score += 60;                          // celý text niekde v strede
  const words = text.split(' ');
  for (const t of tokens) {
    if (words.includes(t)) score += 15;                       // celé slovo
    else if (words.some((w) => w.startsWith(t))) score += 10; // začiatok slova
    else score += 3;                                          // časť slova
  }
  return score;
}

/** Najviac `limit` návrhov zoradených len podľa zhody s napísaným textom. Prázdne pole pri menej ako 2 znakoch. */
export function searchCatalog<T extends { search: string }>(items: T[], rawQuery: string, limit = 10): T[] {
  const q = normalizeSearch(rawQuery).slice(0, 80);
  if (q.length < 2) return [];
  const tokens = q.split(' ');
  return items
    .filter((p) => tokens.every((t) => p.search.includes(t)))
    .map((p) => ({ p, score: relevance(p.search, q, tokens) }))
    .sort((x, y) => y.score - x.score || x.p.search.length - y.p.search.length || x.p.search.localeCompare(y.p.search))
    .slice(0, limit)
    .map(({ p }) => p);
}
