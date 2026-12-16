// Veterinárne diéty: krmivá pre psov s konkrétnym ochorením, podávajú sa na odporúčanie veterinára.
// Nehodnotíme ich skóre ani vhodnosťou a neporovnávame ich s bežnými krmivami; zložky ukazujeme bez farieb.
import type { SupabaseClient } from '@supabase/supabase-js';
import type { AnalysisResult } from './scoring/analyze';

export const VET_TITLE = 'Veterinárna diéta';
export const VET_TEXT =
  'Toto krmivo je veterinárna diéta. Je určené psom s konkrétnym ochorením a podáva sa na odporúčanie veterinára. ' +
  'Platia preň iné štandardy a pes, ktorý ho potrebuje, má iné potreby ako zdravý pes. Preto ho nehodnotíme ' +
  'skóre ani vhodnosťou a neporovnávame ho s bežnými krmivami. Či je pre tvojho psa vhodné, posúdi veterinár.';
export const VET_ITEMS_NOTE = 'Zložky ukazujeme bez hodnotenia, len s vysvetlením, čo jednotlivé zložky sú.';

/** Stĺpec products.veterinarna_dieta; kým nie je v databáze, dotazy fungujú aj bez neho. */
export const VET_COLUMN = 'veterinarna_dieta';

/** Spustí dotaz so stĺpcom veterinarna_dieta; ak stĺpec ešte neexistuje, zopakuje ho bez neho. */
export async function withVetColumn<T>(run: (vet: string) => Promise<T>): Promise<T> {
  try {
    return await run(`, ${VET_COLUMN}`);
  } catch (e) {
    if (!String((e as Error).message).includes(VET_COLUMN)) throw e;
    return run('');
  }
}

/** Je produkt veterinárna diéta? (bez stĺpca v databáze vždy false) */
export async function isVetProduct(sb: SupabaseClient, id: number): Promise<boolean> {
  const { data, error } = await sb.from('products').select(VET_COLUMN).eq('id', id).maybeSingle();
  if (error || !data) return false;
  return (data as Record<string, unknown>)[VET_COLUMN] === true;
}

/** Výsledok bez hodnotenia: bez skóre a farieb, zložky ostávajú s vysvetlením. */
export function neutralResult(r: AnalysisResult): AnalysisResult {
  return {
    ...r,
    score: null,
    verdict: null,
    caps: [],
    parts: null,
    items: r.items.map((it) => ({ ...it, score: null, color: 'seda' as const })),
  };
}
