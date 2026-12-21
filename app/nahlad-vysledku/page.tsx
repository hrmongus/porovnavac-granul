// DOČASNÉ: náhľad stránky výsledku so vzorovým psom, bez zápisu do databázy. Po kontrole zmazať.
import type { Metadata } from 'next';
import { analyze, carbsEstimate } from '@/lib/scoring/analyze';
import { loadReferenceData, percentileBelow, publicClient } from '@/lib/data';
import { parseDog } from '@/lib/dog/validate';
import { doseFor, findings, fitForDog, indicators, type ProductInfo } from '@/lib/v2/report';
import { granulaPick, type GranulaDbProduct } from '@/lib/v2/granula';
import type { StoredResult } from '@/lib/result';
import { Findings, GranulaBlock, GranulaFooter, FitBox, IngredientList, Indicators, ScoreBox } from '@/app/components/ResultTable';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Náhľad výsledku', robots: { index: false, follow: false } };

export default async function Preview({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const sb = publicClient();
  const { data } = await sb.from('products')
    .select('id, name, composition_raw, composition_date, source_url, analytical_raw, energy_raw, life_stage, nutritional_additives_raw, trace_elements_raw, image_url, brands(name)')
    .ilike('name', `%${(q ?? 'Mini Adult').replace(/[%_]/g, '')}%`).limit(1).maybeSingle();
  if (!data) return <p>Nenašlo sa.</p>;
  const product: ProductInfo = {
    brand: (data.brands as unknown as { name: string } | null)?.name ?? '', name: data.name, composition_date: data.composition_date,
    source_url: data.source_url, analytical_raw: data.analytical_raw, energy_raw: data.energy_raw, life_stage: data.life_stage,
    additives_raw: data.nutritional_additives_raw, trace_raw: data.trace_elements_raw,
  };
  const dog = parseDog({ dogname: '', sex: 'pes', kg: '18', years: '4', months: '0', activity: 'mesto', neutered: 'ano', body: 'akurat', focus: ['nic'], allergies: [] })!;
  const ref = await loadReferenceData();
  const r = analyze(data.composition_raw, ref.aliases);
  const { data: gp } = await sb.from('products')
    .select('name, composition_raw, composition_date, source_url, analytical_raw, energy_raw, life_stage, nutritional_additives_raw, trace_elements_raw, brands!inner(name, is_granula)')
    .eq('brands.is_granula', true);
  const granulaProducts: GranulaDbProduct[] = (gp ?? []).map((p) => ({
    brand: 'Granula', name: p.name, composition_raw: p.composition_raw, composition_date: p.composition_date, source_url: p.source_url,
    analytical_raw: p.analytical_raw, energy_raw: p.energy_raw, life_stage: p.life_stage, additives_raw: p.nutritional_additives_raw, trace_raw: p.trace_elements_raw,
  }));
  const fit = fitForDog(r, dog, product);
  const result: StoredResult = {
    ...r, percentile: r.score === null ? null : percentileBelow(r.score, ref.marketScores), market_count: ref.marketScores.length,
    product: { brand: product.brand, name: product.name, composition_date: product.composition_date, source: 'náhľad', image_url: data.image_url },
    fit, granula: granulaPick(dog, granulaProducts, ref.aliases, { score: r.score, fit, productName: product.name, isGranula: false }),
    dose: doseFor(dog, product), findings: findings(r, ref.marketMeatMedian), indicators: indicators(r, ref.marketMeatMedian),
    carbs: carbsEstimate(product.analytical_raw), market_meat_median: ref.marketMeatMedian,
  };
  return (
    <div className="stack">
      <h1>Výsledok <span className="hl">analýzy</span></h1>
      <ScoreBox r={result} />
      <FitBox r={result} female={false} />
      <Findings r={result} />
      <Indicators r={result} />
      <IngredientList r={result} />
      <p className="hint">Náhľad so vzorovým psom</p>
      <GranulaBlock r={result} female={false} orderUrl="https://www.granula.sk/granule-na-mieru" />
      <GranulaFooter r={result} url="https://www.granula.sk/granule-na-mieru" />
    </div>
  );
}
