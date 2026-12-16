import Link from 'next/link';
import { loadReferenceData } from '@/lib/data';
import PartnerSection from './PartnerSection';

const nf = new Intl.NumberFormat('sk-SK');

async function stats(): Promise<{ foods: number; brands: number; ingredients: number } | null> {
  try {
    const d = await loadReferenceData();
    const brands = new Set(d.catalog.map((c) => c.brand.trim().toLowerCase()).filter(Boolean));
    return { foods: d.catalog.length, brands: brands.size, ingredients: d.ingredients.length };
  } catch {
    return null; // bez čísel sa sekcia len nezobrazí, stránka funguje ďalej
  }
}

/** Zdroje, o ktoré sa metodika opiera. Odkazy overené 16. 12. 2026. Zdroje porovnávač neposudzujú ani neodporúčajú. */
const SOURCES = [
  {
    kind: 'Štúdia', org: 'J Am Vet Med Assoc', year: '2002',
    title: 'Effects of diet restriction on life span and age-related changes in dogs',
    who: 'Kealy a kol.',
    use: 'Štíhlejšie kŕmené psy žili v mediáne o 1,8 roka dlhšie.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/11991408/',
    img: '/zdroje/kealy-2002.jpg',
  },
  {
    kind: 'Štúdia', org: 'BMC Veterinary Research', year: '2016',
    title: 'Common food allergen sources in dogs and cats',
    who: 'Mueller, Olivry, Prélaud',
    use: 'Najčastejšie zdroje potravinovej alergie u psov.',
    href: 'https://bmcvetres.biomedcentral.com/articles/10.1186/s12917-016-0633-8',
    img: '/zdroje/mueller-2016.jpg',
  },
  {
    kind: 'Štúdia', org: 'Journal of Animal Science', year: '2007',
    title: 'Protein quality of various raw and rendered by-product meals',
    who: 'Cramer a kol.',
    use: 'Stráviteľnosť bielkovín z múčok a zo surového mäsa.',
    href: 'https://experts.illinois.edu/en/publications/protein-quality-of-various-raw-and-rendered-by-product-meals-comm/',
    img: '/zdroje/cramer-2007.jpg',
  },
  {
    kind: 'Predpis EÚ', org: 'Európska komisia', year: '2013',
    title: 'Nariadenie (EÚ) č. 68/2013 o katalógu kŕmnych surovín',
    who: 'Úradný vestník EÚ',
    use: 'Čo presne znamenajú názvy surovín na obale.',
    href: 'https://eur-lex.europa.eu/eli/reg/2013/68/2022-07-24/eng',
    img: '/zdroje/eu-68-2013.jpg',
  },
  {
    kind: 'Kódex', org: 'FEDIAF', year: '2019',
    title: 'Code of Good Labelling Practice for Pet Food',
    who: 'Európska federácia výrobcov krmív',
    use: 'Pravidlá, ako výrobcovia uvádzajú zloženie.',
    href: 'https://europeanpetfood.org/wp-content/uploads/2022/02/FEDIAF_labeling_code_2019_onlineOctober2019.pdf',
    img: '/zdroje/fediaf-2019.jpg',
  },
  {
    kind: 'Úrad', org: 'U.S. FDA', year: '2024',
    title: "FDA's Work on Potential Causes of Non-Hereditary DCM in Dogs",
    who: 'Food and Drug Administration',
    use: 'Stav vyšetrovania krmív so strukovinami.',
    href: 'https://www.fda.gov/animal-veterinary/animal-health-literacy/questions-answers-fdas-work-potential-causes-non-hereditary-dcm-dogs',
    img: '/zdroje/fda-dcm-2024.jpg',
  },
];

const WEIGHTS = [
  { label: 'Kvalita surovín', pct: 55, note: 'prvé zložky na obale vážia najviac' },
  { label: 'Mäso v hotových granulách', pct: 20, note: 'odhad z percent na obale' },
  { label: 'Transparentnosť', pct: 15, note: 'uvedený pôvod a percentá' },
  { label: 'Spracovanosť', pct: 10, note: 'podiel múčok, škrobov a frakcií' },
];

export default async function HomeSections() {
  const s = await stats();
  return (
    <div className="home">
      {s && (
        <section className="h-stats" aria-label="Porovnávač v číslach">
          <div className="h-stat"><strong>{nf.format(s.foods)}</strong><span>krmív v databáze</span></div>
          <div className="h-stat"><strong>{nf.format(s.brands)}</strong><span>značiek</span></div>
          <div className="h-stat"><strong>{nf.format(s.ingredients)}</strong><span>druhov zložiek s hodnotením</span></div>
          <div className="h-stat h-stat-free"><strong>0 €</strong><span>celý výsledok zadarmo</span></div>
        </section>
      )}

      <section className="h-sec" aria-labelledby="h-preco">
        <p className="eyebrow">Prečo porovnávač granúl</p>
        <h2 id="h-preco">Zloženie granúl je napísané tak, aby sa v ňom vyznal málokto</h2>
        <ul className="h-list">
          <li>
            <strong>Odborné názvy.</strong> „Hydrolyzované živočíšne bielkoviny“ alebo „dehydratované hydinové mäso“ bežnému
            človeku nepovedia, čo v miske naozaj je. Porovnávač každú zložku pomenuje zrozumiteľne a ohodnotí.
          </li>
          <li>
            <strong>Netransparentné zloženie.</strong> Mnohé krmivá neuvádzajú percentá ani z akého zvieraťa surovina je,
            napríklad „živočíšne vedľajšie produkty“ alebo „oleje a tuky“. Takéto zložky hodnotíme nižšie.
          </li>
          <li>
            <strong>Obal predáva, zloženie hovorí fakty.</strong> Hodnotíme len text zloženia, nie značku, cenu ani sľuby na prednej strane obalu.
          </li>
          <li>
            <strong>Strava a pohyb sú v tvojich rukách.</strong> Patria k hlavným veciam, ktoré na psovom zdraví ako majiteľ
            ovplyvníš. V dlhodobej štúdii na 48 labradoroch dostávala polovica psov o štvrtinu menej jedla ako jej pár. Tieto
            štíhlejšie psy žili v mediáne 13 rokov, ostatné 11,2 roka (Kealy a kol. 2002).
          </li>
        </ul>
      </section>

      <section className="h-sec h-free" aria-labelledby="h-free">
        <p className="eyebrow">Zadarmo</p>
        <h2 id="h-free">Celý výsledok dostaneš zadarmo</h2>
        <ul className="h-checks">
          <li>skóre zloženia 0 až 100 a rozbor každej zložky</li>
          <li>či sa krmivo hodí práve tvojmu psovi</li>
          <li>odporúčaná denná dávka v gramoch, ak sa dá vypočítať</li>
        </ul>
        <p className="h-note">Neplatíš nič. Za výsledok chceme len meno a e-mail, kópiu ti pošleme aj do schránky.</p>
        <a className="btn" href="#zaciatok">Porovnať moje granule</a>
      </section>

      <section className="h-sec" aria-labelledby="h-metodika">
        <p className="eyebrow">Metodika</p>
        <h2 id="h-metodika">Ako hodnotíme</h2>
        <p className="h-p">
          Každá zložka dostane 0 až 100 bodov podľa kvality a pôvodu suroviny. Skóre krmiva skladáme zo štyroch ukazovateľov.
          Pravidlá sú rovnaké pre všetky krmivá vrátane receptúr Granula.
        </p>
        <ul className="h-weights">
          {WEIGHTS.map((w) => (
            <li key={w.label}>
              <div className="h-w-top"><span>{w.label}</span><strong>{w.pct} %</strong></div>
              <div className="h-w-bar" aria-hidden="true"><i style={{ width: `${w.pct}%` }} /></div>
              <span className="h-w-note">{w.note}</span>
            </li>
          ))}
        </ul>
        <p className="h-p h-small">
          Každá červená zložka mimo prvých piatich ubere 3 body (najviac 15). Červená zložka medzi prvými piatimi obmedzí skóre na 49,
          umelé farbivo, syntetický konzervant alebo cukor na 69.
        </p>
        <p className="h-p"><Link href="/metodika">Celá metodika →</Link></p>
      </section>

      <section className="h-sec" aria-labelledby="h-zdroje">
        <p className="eyebrow">Z čoho vychádzame</p>
        <h2 id="h-zdroje">Pravidlá opierame o výskum a úradné predpisy</h2>
        <p className="h-p">Pri každom pravidle v metodike uvádzame dôvod a zdroj. Tieto zdroje porovnávač nehodnotili ani neodporúčajú.</p>
        <ul className="h-docs">
          {SOURCES.map((d) => (
            <li key={d.href}>
              <a className="h-doc" href={d.href} target="_blank" rel="noopener noreferrer">
                <span className="h-sheet" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="h-sheet-img" src={d.img} alt="" loading="lazy" width={640} height={762} />
                  <span className="h-sheet-kind">{d.kind}</span>
                </span>
                <span className="h-doc-meta">
                  <span className="h-doc-who">{d.who}, {d.year}</span>
                  <span className="h-doc-use">{d.use}</span>
                  <span className="h-doc-open">Otvoriť zdroj →</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <PartnerSection />
    </div>
  );
}
