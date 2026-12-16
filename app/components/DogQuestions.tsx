'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BREEDS, type Activity, type Body, type DogAnswers } from '@/lib/dog/engine';
import { ALLERGY_OPTIONS, FOCUS_OPTIONS } from '@/lib/dog/validate';
import { IconArrowLeft, IconArrowRight, IconCheck, IconSearch } from './Icons';

/** Rozpracované odpovede: '' = ešte nezodpovedané (nič nie je predvolené). */
export type DogDraft = Omit<DogAnswers, 'sex' | 'activity' | 'neutered' | 'pregnant' | 'body'> & {
  sex: DogAnswers['sex'] | '';
  activity: Activity | '';
  neutered: DogAnswers['neutered'] | '';
  pregnant: '' | 'nie' | 'early' | 'late';
  body: Body | '';
};

/** Prázdne odpovede v tvare konfigurátora na granula.sk. Meno psa sa nepýtame. */
export const EMPTY_DOG: DogDraft = {
  dogname: '', sex: '', breed: '', breedSet: false, kg: '', years: '', months: '', weeks: '',
  activity: '', neutered: '', pregnant: '', body: '', focus: [], allergies: [],
};

/** Hotové odpovede v tvare konfigurátora (volať až po prejdení všetkých otázok). */
export function toAnswers(d: DogDraft): DogAnswers {
  return {
    ...d,
    sex: d.sex || 'pes',
    activity: d.activity || 'mesto',
    neutered: d.neutered || 'nie',
    pregnant: d.pregnant === 'early' || d.pregnant === 'late' ? d.pregnant : '',
    body: d.body || 'akurat',
  };
}

const fold = (s: string) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
const toNum = (s: string) => parseFloat(s.replace(',', '.'));

interface Opt<T extends string> { id: T; label: string; sub?: string; level?: number }

/** Jedna možnosť z viacerých: veľké dlaždice (vedľa seba) alebo riadky (pod sebou). */
function Choice<T extends string>({ name, value, options, onChange, labelledBy, layout = 'rows' }: {
  name: string; value: T | null; options: Opt<T>[]; onChange: (v: T) => void; labelledBy: string; layout?: 'rows' | 'tiles';
}) {
  return (
    <div className={layout === 'tiles' ? `tiles tiles-${options.length}` : 'opts'} role="radiogroup" aria-labelledby={labelledBy}>
      {options.map((o) => (
        <label key={o.id} className={layout === 'tiles' ? 'tile' : 'opt'}>
          <input type="radio" name={name} checked={value === o.id} onChange={() => onChange(o.id)} onClick={() => value === o.id && onChange(o.id)} />
          {o.level !== undefined && (
            <span className="level" aria-hidden="true">{[1, 2, 3, 4].map((n) => <i key={n} className={n <= o.level! ? 'on' : ''} />)}</span>
          )}
          <span className="opt-text"><b>{o.label}</b>{o.sub && <small>{o.sub}</small>}</span>
          <span className="tick" aria-hidden="true"><IconCheck size={14} /></span>
        </label>
      ))}
    </div>
  );
}

/** Viac možností naraz ako dlaždice so zaškrtnutím. */
function Multi({ options, selected, onToggle, labelledBy }: {
  options: { id: string; label: string }[]; selected: string[]; onToggle: (id: string) => void; labelledBy: string;
}) {
  return (
    <div className="multi" role="group" aria-labelledby={labelledBy}>
      {options.map((o) => (
        <label key={o.id} className="multi-opt">
          <input type="checkbox" checked={selected.includes(o.id)} onChange={() => onToggle(o.id)} />
          <span className="box" aria-hidden="true"><IconCheck size={12} /></span>
          <span>{o.label}</span>
        </label>
      ))}
    </div>
  );
}

// Poradie a otázky ako v konfigurátore na granula.sk (granule-na-mieru), len bez mena psa.
const STEPS = 7;
type AllergyStatus = 'nie' | 'neviem' | 'ano';

/** Otázky o psovi po jednej obrazovke – hodnoty rovnaké ako v konfigurátore na granula.sk. */
export default function DogQuestions({ value, onChange, onDone, onBack }: {
  value: DogDraft; onChange: (d: DogDraft) => void; onDone: () => void; onBack: () => void;
}) {
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState<'fwd' | 'back'>('fwd');
  const [breedQ, setBreedQ] = useState(() => BREEDS.find((b) => b.id === value.breed)?.name ?? '');
  const [allergy, setAllergy] = useState<AllergyStatus | null>(value.allergies.length ? 'ano' : null);
  const [error, setError] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const set = (p: Partial<DogDraft>) => { setError(null); onChange({ ...value, ...p }); };
  const female = value.sex === 'fenka';
  const canBePregnant = female && value.neutered === 'nie';

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  // po prechode na ďalšiu otázku presunie fokus na nadpis (čítačky obrazovky, klávesnica)
  useEffect(() => { titleRef.current?.focus({ preventScroll: true }); }, [step]);

  // Rovnaký zoznam plemien ako konfigurátor na granula.sk (BREEDS z engine.js, v rovnakom poradí).
  const [breedOpen, setBreedOpen] = useState(false);
  const breedHits = useMemo(() => {
    const q = fold(breedQ.trim());
    const chosen = BREEDS.find((b) => b.id === value.breed);
    if (!q || (chosen && chosen.name === breedQ)) return BREEDS;
    return BREEDS.filter((b) => fold(b.name).includes(q));
  }, [breedQ, value.breed]);

  function go(n: number) {
    if (timer.current) clearTimeout(timer.current);
    setError(null);
    setDir(n > step ? 'fwd' : 'back');
    setStep(n);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  /** Po výbere jednej možnosti krátko ukáže zaškrtnutie a pokračuje. */
  function goSoon(n: number) {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => go(n), 260);
  }
  function next() {
    setError(null);
    if (step === 3 && !(toNum(value.kg) > 0)) return setError('Zadaj hmotnosť psa.');
    if (step === 3 && !(toNum(value.years || '0') > 0 || toNum(value.months || '0') > 0)) return setError('Doplň vek: aspoň roky alebo mesiace.');
    if (step === 5 && !value.neutered) return setError(`Vyber, či je ${female ? 'kastrovaná alebo sterilizovaná' : 'kastrovaný'}.`);
    if (step === 5 && canBePregnant && !value.pregnant) return setError('Vyber, či je gravidná.');
    if (step === 5 && !value.body) return setError('Vyber postavu.');
    if (step === 6 && !allergy) return setError('Vyber jednu z možností.');
    if (step === 6 && allergy === 'ano' && value.allergies.length === 0) return setError(`Označ aspoň jednu surovinu, ktorá ${female ? 'jej' : 'mu'} nesedí.`);
    if (step === 7 && value.focus.length === 0) return setError('Vyber aspoň jednu možnosť. Ak nič nerieši, daj „Nič konkrétne“.');
    if (step < STEPS) go(step + 1);
    else onDone();
  }
  const toggleFocus = (id: string) => {
    const list = value.focus;
    if (id === 'nic') return set({ focus: list.includes('nic') ? [] : ['nic'] });
    const rest = list.filter((x) => x !== 'nic');
    set({ focus: rest.includes(id) ? rest.filter((x) => x !== id) : [...rest, id] });
  };
  const toggleAllergy = (id: string) =>
    set({ allergies: value.allergies.includes(id) ? value.allergies.filter((x) => x !== id) : [...value.allergies, id] });
  const pickAllergy = (s: AllergyStatus) => {
    setAllergy(s);
    if (s !== 'ano') { set({ allergies: [] }); goSoon(7); } else setError(null);
  };
  const selectedBreed = BREEDS.find((b) => b.id === value.breed);

  const head = (title: string, lead: string) => (
    <>
      <h2 className="q-title" id={`q-${step}`} tabIndex={-1} ref={titleRef}>{title}</h2>
      <p className="q-lead">{lead}</p>
    </>
  );

  // Ďalej netreba tam, kde sa po výbere pokračuje samo (ostáva Späť).
  const autoStep = step === 1 || step === 4 || (step === 6 && allergy !== 'ano');

  return (
    <form className="quiz" onSubmit={(e) => { e.preventDefault(); next(); }} noValidate>
      <div className="quiz-top">
        <span className="quiz-count">Otázka {step} z {STEPS}</span>
        <div className="segments" role="progressbar" aria-label="Postup v otázkach" aria-valuemin={1} aria-valuemax={STEPS} aria-valuenow={step}>
          {Array.from({ length: STEPS }, (_, i) => <i key={i} className={i < step ? 'on' : ''} />)}
        </div>
      </div>

      <div key={step} className={`q-body q-${dir}`}>
        {step === 1 && (
          <>
            {head('Je to pes, alebo fenka?', 'Podľa toho sa ďalej pýtame na kastráciu a graviditu.')}
            <Choice name="sex" labelledBy="q-1" layout="tiles" value={value.sex || null}
              onChange={(sex) => { set({ sex, pregnant: sex === 'pes' ? '' : value.pregnant }); goSoon(2); }}
              options={[{ id: 'pes', label: 'Pes' }, { id: 'fenka', label: 'Fenka' }]} />
          </>
        )}

        {step === 2 && (
          <>
            {head('Aké je to plemeno?', 'Podľa plemena odhadneme veľkosť a dennú dávku. Ak plemeno nevieš, vyber kríženca podľa veľkosti.')}
            <div className="field">
              <label htmlFor="breed" className="visually-hidden">Plemeno</label>
              <div className="search">
                <IconSearch className="search-icon" />
                <input id="breed" type="text" autoComplete="off" value={breedQ}
                  role="combobox" aria-expanded={breedOpen} aria-controls="breed-list" aria-autocomplete="list"
                  onFocus={() => setBreedOpen(true)} onClick={() => setBreedOpen(true)}
                  onKeyDown={(e) => { if (e.key === 'Escape') setBreedOpen(false); }}
                  onBlur={() => setTimeout(() => setBreedOpen(false), 150)}
                  onChange={(e) => { setBreedQ(e.target.value); setBreedOpen(true); set({ breed: '', breedSet: false }); }} placeholder="Hľadaj plemeno, napr. labrador" />
              </div>
            </div>
            {selectedBreed && !breedOpen && (
              <div className="selected-row">
                <span className="sel-check" aria-hidden="true"><IconCheck size={14} /></span>
                <span><b>{selectedBreed.name}</b> <span className="hint">· {selectedBreed.range} kg</span></span>
                <button type="button" className="linklike" onClick={() => { setBreedQ(''); set({ breed: '', breedSet: false }); setBreedOpen(true); }}>Zmeniť</button>
              </div>
            )}
            {breedOpen && (
              <ul id="breed-list" className="hits breed-list" role="listbox" aria-label="Plemená">
                {breedHits.map((b) => (
                  <li key={b.id} role="option" aria-selected={b.id === value.breed}>
                    <button type="button" onMouseDown={(e) => e.preventDefault()}
                      onClick={() => { set({ breed: b.id, breedSet: true, kg: value.kg || String(b.avg) }); setBreedQ(b.name); setBreedOpen(false); }}>
                      <span>{b.name}</span> <span className="hint">{b.range} kg</span>
                    </button>
                  </li>
                ))}
                {breedHits.length === 0 && <li className="hint" style={{ padding: 14 }}>Plemeno sme nenašli. Vyber kríženca podľa veľkosti alebo pokračuj, veľkosť určíme podľa hmotnosti.</li>}
              </ul>
            )}
          </>
        )}

        {step === 3 && (
          <>
            {head('Koľko váži a koľko má rokov?', 'Z toho spočítame dennú dávku a životnú fázu: šteňa, dospelý alebo senior.')}
            <div className="field">
              <label htmlFor="kg">Hmotnosť</label>
              <div className="unit-input">
                <input id="kg" type="text" inputMode="decimal" value={value.kg.replace('.', ',')} placeholder="18"
                  onChange={(e) => set({ kg: e.target.value.replace(',', '.').replace(/[^0-9.]/g, '') })} />
                <span>kg</span>
              </div>
              {selectedBreed && <p className="hint">Predvyplnili sme priemer pre plemeno {selectedBreed.name}. Ak vieš presnú váhu, prepíš ju.</p>}
            </div>
            <div className="row2">
              <div className="field">
                <label htmlFor="years">Vek</label>
                <div className="unit-input">
                  <input id="years" type="text" inputMode="numeric" value={value.years} placeholder="4" onChange={(e) => set({ years: e.target.value.replace(/\D/g, '').slice(0, 2) })} />
                  <span>rokov</span>
                </div>
              </div>
              <div className="field">
                <label htmlFor="months"><span className="visually-hidden">Vek, </span>a mesiace</label>
                <div className="unit-input">
                  <input id="months" type="text" inputMode="numeric" value={value.months} placeholder="0" onChange={(e) => set({ months: String(Math.min(11, +e.target.value.replace(/\D/g, '') || 0)).replace(/^0$/, '') })} />
                  <span>mes.</span>
                </div>
              </div>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            {head('Ako vyzerá bežný deň?', 'Na gauči potrebuje inú dávku než pri behu v lese.')}
            <Choice<Activity> name="activity" labelledBy="q-4" value={value.activity || null} onChange={(activity) => { set({ activity }); goSoon(5); }} options={[
              { id: 'doma', label: 'Neaktívny', sub: 'menej ako 30 min pohybu denne', level: 1 },
              { id: 'mesto', label: 'Mierne aktívny', sub: '30 min až 1 hod pohybu denne', level: 2 },
              { id: 'sport', label: 'Aktívny', sub: '1 až 2 hod pohybu denne', level: 3 },
              { id: 'praca', label: 'Super aktívny', sub: 'viac ako 2 hod pohybu denne', level: 4 },
            ]} />
          </>
        )}

        {step === 5 && (
          <>
            {head('Ešte dve veci.', 'Obe menia, koľko energie denne spáli.')}
            <p className="field-title" id="t-neut">Je {female ? 'kastrovaná alebo sterilizovaná' : 'kastrovaný'}?</p>
            <Choice name="neutered" labelledBy="t-neut" layout="tiles" value={value.neutered || null} onChange={(neutered) => set({ neutered, pregnant: neutered === 'ano' ? '' : value.pregnant })}
              options={[{ id: 'ano', label: 'Áno' }, { id: 'nie', label: 'Nie' }]} />
            {canBePregnant && (
              <>
                <p className="field-title" id="t-preg">Je gravidná?</p>
                <Choice name="pregnant" labelledBy="t-preg" value={value.pregnant || null} onChange={(pregnant) => set({ pregnant })} options={[
                  { id: 'nie', label: 'Nie' }, { id: 'early', label: 'Áno, prvých 6 týždňov' }, { id: 'late', label: 'Áno, posledné 3 týždne' },
                ]} />
              </>
            )}
            <p className="field-title" id="t-body">Aká je postava?</p>
            <Choice<Body> name="body" labelledBy="t-body" layout="tiles" value={value.body || null} onChange={(body) => set({ body })} options={[
              { id: 'chudsi', label: 'Chudší', sub: 'rebrá vidno' },
              { id: 'akurat', label: 'Akurát', sub: 'rebrá nahmatáš' },
              { id: 'navyse', label: 'Kilo navyše', sub: 'rebrá ťažko nahmatáš' },
            ]} />
          </>
        )}

        {step === 6 && (
          <>
            {head(`Má ${female ? 'fenka' : 'pes'} potravinovú alergiu?`, `Ak áno, vo výsledku ťa upozorníme na suroviny, ktoré ${female ? 'jej' : 'mu'} nesedia.`)}
            <Choice<AllergyStatus> name="allergy" labelledBy="q-6" value={allergy} onChange={pickAllergy} options={[
              { id: 'nie', label: 'Nemá' },
              { id: 'neviem', label: 'Neviem', sub: 'žiadnu sme nepozorovali' },
              { id: 'ano', label: 'Áno, na niečo', sub: 'označíš suroviny' },
            ]} />
            {allergy === 'ano' && (
              <div className="reveal">
                <p className="field-title" id="t-alg">Čo {female ? 'jej' : 'mu'} nesedí?</p>
                <Multi labelledBy="t-alg" options={ALLERGY_OPTIONS} selected={value.allergies} onToggle={toggleAllergy} />
              </div>
            )}
          </>
        )}

        {step === 7 && (
          <>
            {head('Na čo sa máme zamerať?', 'Vyber všetko, čo platí. Podľa toho posúdime, ako sa krmivo hodí.')}
            <Multi labelledBy="q-7" options={FOCUS_OPTIONS} selected={value.focus} onToggle={toggleFocus} />
          </>
        )}
      </div>

      {error && <p className="error" role="alert">{error}</p>}
      <div className="q-nav">
        <button type="button" className="back" onClick={() => (step > 1 ? go(step - 1) : onBack())}><IconArrowLeft size={16} /> Späť</button>
        {!autoStep && (
          <button className="btn" type="submit">{step < STEPS ? <>Ďalej <IconArrowRight size={16} /></> : 'Vyhodnotiť krmivo'}</button>
        )}
      </div>
    </form>
  );
}
