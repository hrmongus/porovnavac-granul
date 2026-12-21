import Link from 'next/link';
import { displayName, nameWithoutBrand } from '@/lib/product-name';
import ClickableIngredients from './IngredientList';
import ProductImage from './ProductImage';
import { COLOR_LEGEND, COLOR_NAME, type StoredResult } from '@/lib/result';
import { colorOf } from '@/lib/scoring/rules';
import { scoreBasis, verdictText } from '@/lib/score-basis';
import HowWeScore from './HowWeScore';
import { VET_ITEMS_NOTE, VET_TEXT, VET_TITLE } from '@/lib/vet';
import Gauge from './Gauge';
import { IconCross, IconInfo, IconVet, IconWarn } from './Icons';


export function ScoreBox({ r }: { r: StoredResult }) {
  if (r.score === null) {
    return (
      <div className="card">
        <p className="verdict">Skóre sa nedalo vypočítať</p>
        <p>Žiadnu zo zložiek zatiaľ nepoznáme. Doplníme ich do databázy.</p>
      </div>
    );
  }
  const color = colorOf(r.score);
  return (
    <div className="card panel score-box">
      <Gauge value={r.score} label="skóre zloženia zo 100" />
      <div className="score-text">
        <p className="eyebrow">Skóre zloženia</p>
        <p className="verdict">{verdictText(r.score)}</p>
        <p className="score-color"><span className={`sem c-${color}`} aria-hidden="true" />{BAND_NAME[color]} pásmo · podľa našej metodiky</p>
        <ul className="basis">{scoreBasis(r).map((t, i) => <li key={i}>{t}</li>)}</ul>
        {r.product && (
          <div className="product-line">
            <ProductImage url={r.product.image_url} brand={r.product.brand} size={120} />
            <p><strong>{r.product.brand}</strong> {nameWithoutBrand(r.product.brand, r.product.name)}</p>
          </div>
        )}
        <HowWeScore />
      </div>
    </div>
  );
}

const BAND_NAME = { zelena: 'Zelené', zlta: 'Žlté', oranzova: 'Oranžové', cervena: 'Červené', seda: 'Šedé' } as const;

const FIT_COLOR = { vyborne: 'zelena', vyhrady: 'zlta', 'skor-nie': 'oranzova', nie: 'cervena' } as const;

export function FitBox({ r, female }: { r: StoredResult; female: boolean }) {
  if (!r.fit || typeof r.fit.score !== 'number') return null; // staršie analýzy bez skóre
  const f = r.fit;
  return (
    <div className={`card fit fit-${f.level}`}>
      <h3>Ako sa hodí pre tvojho psa</h3>
      <div className="score-box fit-head">
        <Gauge value={f.score} label="zo 100" size="sm" />
        <p className="fit-title"><span className={`sem c-${FIT_COLOR[f.level]}`} aria-hidden="true" />{f.title}</p>
      </div>
      {f.reasons.length > 0 && (
        <ul className="reasons">
          {f.reasons.map((x, i) => (
            <li key={i} className={x.info ? 'r-info' : x.cap !== undefined ? 'r-no' : 'r-warn'}>
              {x.info ? <IconInfo size={18} /> : x.cap !== undefined ? <IconCross size={18} /> : <IconWarn size={18} />}
              <span>{x.text}{!x.info && x.cap === undefined && <span className="hint"> (−{x.points})</span>}</span>
            </li>
          ))}
        </ul>
      )}
      {f.score >= 100 && <p>Tieto granule sa tvojmu psovi hodia na 100 %.</p>}
      {r.dose && (
        <p className="dose">
          <strong>{female ? 'Tvoja fenka by mala' : 'Tvoj pes by mal'} zjesť cca {r.dose.grams} g denne</strong> (odhad). Začni touto dávkou a podľa váhy dolaď o ±10 %.
          {r.dose.estimatedEnergy && <span className="hint"> Energiu krmiva sme vypočítali z analytických zložiek.</span>}
        </p>
      )}
      {!r.product && <p className="hint">Pri vloženom texte nepoznáme analytické zložky ani určenie krmiva, preto sme skontrolovali len zloženie (alergie, trávenie, kĺby). Dávku bez analytických zložiek nevieme vypočítať.</p>}
      {f.vetNote && <p className="hint">Nie je to veterinárna rada.</p>}
    </div>
  );
}

export function Findings({ r }: { r: StoredResult }) {
  if (!r.findings || (r.findings.good.length + r.findings.bad.length === 0)) return null;
  return (
    <div className="card">
      <h3>Hlavné <span className="hl">zistenia</span></h3>
      <ul className="findings">
        {r.findings.good.map((t, i) => <li key={`g${i}`} className="good"><span className="sign" aria-label="plus">+</span>{t}</li>)}
        {r.findings.bad.map((t, i) => <li key={`b${i}`} className="bad"><span className="sign" aria-label="mínus">−</span>{t}</li>)}
      </ul>
    </div>
  );
}

export function Indicators({ r }: { r: StoredResult }) {
  if (!r.indicators?.length) return null;
  return (
    <div className="card">
      <h3>Štyri <span className="hl">ukazovatele</span></h3>
      <ul className="indicators">
        {r.indicators.map((ind) => (
          <li key={ind.key}>
            <details>
              <summary>
                <span className="ind-label">{ind.label}</span>
                <span className="ind-bar" aria-hidden="true"><span className={`c-${colorOf(ind.points)}`} style={{ width: `${Math.max(4, ind.points)}%` }} /></span>
                <span className="ind-word">{ind.word}</span>
              </summary>
              <p>{ind.text}</p>
            </details>
          </li>
        ))}
      </ul>
      <p className="hint">Klikni na ukazovateľ pre vysvetlenie. Ako sa počítajú, je v <Link href="/metodika">metodike</Link>.</p>
    </div>
  );
}

/** Veterinárna diéta: výrazné upozornenie namiesto skóre a vhodnosti. */
export function VetNotice({ r }: { r: StoredResult }) {
  return (
    <div className="card panel vet-notice" role="note">
      <p className="vet-label"><IconVet size={16} />{VET_TITLE}</p>
      <p className="verdict">Toto krmivo nehodnotíme ani neporovnávame</p>
      <p>{VET_TEXT}</p>
      {r.product && (
        <div className="product-line">
          <ProductImage url={r.product.image_url} brand={r.product.brand} size={120} />
          <p><strong>{r.product.brand}</strong> {nameWithoutBrand(r.product.brand, r.product.name)}</p>
        </div>
      )}
    </div>
  );
}

export function IngredientList({ r }: { r: StoredResult }) {
  if (r.vet) {
    return (
      <section className="stack" aria-labelledby="zlozky-title">
        <h3 id="zlozky-title">Zložky <span className="hl">v poradí z etikety</span></h3>
        <p className="hint">{VET_ITEMS_NOTE}</p>
        <ClickableIngredients items={r.items} neutral />
      </section>
    );
  }
  return (
    <section className="stack" aria-labelledby="zlozky-title">
      <h3 id="zlozky-title">Zložky <span className="hl">v poradí z etikety</span></h3>
      <ClickableIngredients items={r.items} />
      {r.unknown_items.length > 0 && <p className="hint">Šedé zložky zatiaľ nepoznáme, do skóre sa nepočítajú a doplníme ich.</p>}
      {r.carbs != null && <p className="hint">Sacharidy odhadom {String(r.carbs).replace('.', ',')} % (z analytických zložiek). Len informácia, nehodnotia sa.</p>}
      {r.caps.length > 0 && <p className="hint">Uplatnené obmedzenie skóre: {r.caps.join('; ')}.</p>}
      <Legend />
    </section>
  );
}

export function Legend() {
  return (
    <div className="card legend-card">
      <h3>Legenda</h3>
      <ul className="legend">
        {COLOR_LEGEND.map((l) => (
          <li key={l.color}>
            <span className={`chip c-${l.color}`}>{COLOR_NAME[l.color]} · {l.range}</span>
            <span>{l.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Bod 9: odporúčanie Granula – vizuálne oddelené, s označením prevádzkovateľa. */
export function GranulaBlock({ r, female, orderUrl }: { r: StoredResult; female: boolean; orderUrl: string }) {
  const g = r.granula;
  // bod 9.1: žiadne odporúčanie, ak sa krmivo hodí na 100 (okrem tlačidla pri Granule) alebo ak žiadna receptúra nemá 100
  if (!g || !g.mode || g.mode === 'none') return null;
  const disclosure = <p className="hint">Porovnávač prevádzkuje Granula. Naše receptúry hodnotíme rovnakou verejnou metodikou ako všetky ostatné.</p>;
  if (g.mode === 'fits') {
    if (!g.recipeId) return null; // iná značka so 100/100 – nič neponúkame
    return (
      <section className="granula-block" aria-labelledby="granula-title">
        <h2 id="granula-title">Granula <span className="own">Náš produkt</span></h2>
        {disclosure}
        <div className="card stack">
          <p>Granula {g.name} sa tvojmu psovi hodí na 100 %. Objednať si ju môžeš priamo na granula.sk.</p>
          <a className="btn" href={orderUrl}>Objednať na granula.sk</a>
        </div>
      </section>
    );
  }
  return (
    <section className="granula-block" aria-labelledby="granula-title">
      <h2 id="granula-title">Granule na mieru <span className="own">Náš produkt</span></h2>
      {disclosure}
      <div className="card stack">
        <div className="granula-head">
          {/* eslint-disable-next-line @next/next/no-img-element -- fotka z granula.sk, bez optimalizácie */}
          {g.img && <img src={g.img} alt={`Granula – ${g.name}`} width={120} height={120} />}
          <div>
            <p className="picked"><strong>Granula</strong> {g.name} <span className="own">Náš produkt</span></p>
            <p>{g.better ? 'Tvojmu psovi sa hodí lepšie a má aj vyššie skóre zloženia.' : 'Granule vyskladané podľa potrieb tvojho psa.'}</p>
            {g.why && <p className="hint">{g.why}</p>}
          </div>
        </div>
        <table className="compare">
          <thead><tr><th></th><th><span className="cmp-long">{r.product ? displayName(r.product.brand, r.product.name) : 'Tvoje granule'}</span><span className="cmp-short">Tvoje krmivo</span></th><th><span className="cmp-long">Granula {g.name}</span><span className="cmp-short">Granula</span></th></tr></thead>
          <tbody>
            <tr><th>Skóre zloženia</th><td>{r.score ?? '–'}/100</td><td>{g.score ?? '–'}/100</td></tr>
            <tr><th>Hodí sa pre tvojho psa</th><td>{r.fit?.score ?? '–'}/100</td><td>{g.fit?.score ?? '–'}/100</td></tr>
            <tr><th>Mäso v granulách</th><td>{r.parts?.meat_pct != null ? `${r.parts.meat_pct} %` : 'neuvádza'}</td><td>{g.meat_pct != null ? `${g.meat_pct} %` : 'neuvádza'}</td></tr>
            <tr><th>Dávka denne</th><td>{r.dose ? `cca ${r.dose.grams} g` : '–'}</td><td>cca {g.grams} g</td></tr>
          </tbody>
        </table>
        <p>
          {female ? 'Tvoja fenka by mala' : 'Tvoj pes by mal'} zjesť cca <strong>{g.grams} g denne</strong>
          {g.pricePerDay != null && <> · cca <strong>{g.pricePerDay.toFixed(2).replace('.', ',')} € na deň</strong> <span className="hint">(vrece {g.bagLabel}, s mesačným predplatným)</span></>}
        </p>
        <a className="btn" href={orderUrl}>Objednať granule na mieru</a>
      </div>
    </section>
  );
}

/** Je na výsledku zobrazený blok Granula (odporúčanie alebo tlačidlo pri Granule so 100/100)? */
export function granulaBlockShown(r: StoredResult): boolean {
  const g = r.granula;
  return !!g && (g.mode === 'recommend' || (g.mode === 'fits' && !!g.recipeId));
}

/** Bod 9.1, časť 5: výrazný blok Granula úplne dole – len keď nie je zobrazený blok Granula (aby odkaz nebol dvakrát). */
export function GranulaFooter({ r, url }: { r: StoredResult; url: string }) {
  if (granulaBlockShown(r)) return null;
  return (
    <section className="granula-cta" aria-labelledby="granula-cta-title">
      <p className="own own-inv">Náš produkt</p>
      <h2 id="granula-cta-title">Granula: granule vyskladané na mieru pre každého psa</h2>
      <p>Zložíme krmivo presne pre tvojho psa podľa veku, váhy, aktivity aj citlivostí.</p>
      <a className="granula-cta-btn" href={url}>Pozri, čo by sme vybrali pre tvojho psa</a>
    </section>
  );
}
