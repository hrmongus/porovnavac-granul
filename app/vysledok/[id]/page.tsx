import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { adminClient } from '@/lib/server/admin';
import type { StoredResult } from '@/lib/result';
import { Findings, GranulaBlock, GranulaFooter, FitBox, IngredientList, Indicators, ScoreBox, VetNotice } from '@/app/components/ResultTable';
import EmailGate from '@/app/components/EmailGate';
import { configuratorUrl, ensureQuizId } from '@/lib/server/granula-quiz';
import { parseDog } from '@/lib/dog/validate';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Výsledok analýzy', robots: { index: false, follow: false } };

export default async function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data } = await adminClient().from('analyses').select('id, result, lead_id, dog, created_at, granula_quiz_id').eq('id', id).maybeSingle();
  if (!data) notFound();
  const dog = data.dog as { sex?: string } | null;
  const female = dog?.sex === 'fenka';

  const r = data.result as StoredResult;
  // Veterinárna diéta: bez skóre a odporúčaní, preto ani bez e-mailovej brány.
  if (r.vet) {
    const vdate = new Date(data.created_at).toLocaleDateString('sk-SK');
    return (
      <div className="stack">
        <h1>Zloženie <span className="hl">krmiva</span></h1>
        <VetNotice r={r} />
        <IngredientList r={r} />
        <p className="hint">
          Zobrazené {vdate}
          {r.product && <> · zloženie podľa etikety{r.product.composition_date && <> k {new Date(r.product.composition_date).toLocaleDateString('sk-SK')}</>}, zdroj: {r.product.source ?? 'neuvedený'}</>} ·{' '}
          <Link href={`/nahlasit-chybu?analyza=${data.id}`}>Nahlásiť chybu</Link> · <Link href="/">Vyhodnotiť iné granule</Link>
        </p>
      </div>
    );
  }

  // Výsledok sa zobrazí až po zadaní mena a e-mailu (meno človeka, nie psa).
  if (data.lead_id === null) {
    return (
      <div className="stack">
        <h1>Výsledok <span className="hl">je hotový</span></h1>
        <EmailGate analysisId={data.id} />
      </div>
    );
  }

  // odkaz na konfigurátor na granula.sk s rovnakými odpoveďami (bod 10); pri chybe len začiatok konfigurátora
  const quizId = await ensureQuizId(data.id, parseDog(data.dog), data.granula_quiz_id, r.granula);
  const date = new Date(data.created_at).toLocaleDateString('sk-SK');
  return (
    <div className="stack">
      <h1>Výsledok <span className="hl">analýzy</span></h1>
      <ScoreBox r={r} />
      <FitBox r={r} female={female} />
      <Findings r={r} />
      <Indicators r={r} />
      <IngredientList r={r} />
      <p className="hint">
        Analýza z {date} · metodika verzia {r.methodology_version}
        {r.product && <> · zloženie podľa etikety{r.product.composition_date && <> k {new Date(r.product.composition_date).toLocaleDateString('sk-SK')}</>}, zdroj: {r.product.source ?? 'neuvedený'}</>} ·{' '}
        <Link href={`/nahlasit-chybu?analyza=${data.id}`}>Nahlásiť chybu</Link> · <Link href="/">Vyhodnotiť ďalšie granule</Link>
      </p>
      {r.product && (
        <p className="hint">
          Ste výrobca a zloženie nesedí? <Link href={`/nahlasit-chybu?analyza=${data.id}&vyrobca=1`}>Pošlite nám správne zloženie</Link>.
        </p>
      )}
      <GranulaBlock r={r} female={female} orderUrl={configuratorUrl(quizId)} />
      <GranulaFooter r={r} url={configuratorUrl(quizId, 'paticka')} />
    </div>
  );
}
