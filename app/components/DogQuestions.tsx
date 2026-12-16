'use client';
import { useMemo, useState } from 'react';
import { BREEDS, type Activity, type Body, type DogAnswers } from '@/lib/dog/engine';
import { ALLERGY_OPTIONS, FOCUS_OPTIONS } from '@/lib/dog/validate';

/** Prázdne odpovede v tvare konfigurátora na granula.sk. Meno psa sa nepýtame. */
export const EMPTY_DOG: DogAnswers = {
  dogname: '', sex: 'pes', breed: '', breedSet: false, kg: '', years: '', months: '', weeks: '',
  activity: 'mesto', neutered: 'nie', pregnant: '', body: 'akurat', focus: [], allergies: [],
};

const fold = (s: string) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
const toNum = (s: string) => parseFloat(s.replace(',', '.'));

interface Opt<T extends string> { id: T; label: string; sub?: string }

/** Výber jednej možnosti ako riadky (A+). */
function Rows<T extends string>({ name, value, options, onChange, labelledBy }: {
  name: string; value: T; options: Opt<T>[]; onChange: (v: T) => void; labelledBy: string;
}) {
  return (
    <div className="opts" role="radiogroup" aria-labelledby={labelledBy}>
      {options.map((o) => (
        <label key={o.id} className="opt">
          <input type="radio" name={name} checked={value === o.id} onChange={() => onChange(o.id)} />
          <span className="opt-text"><b>{o.label}</b>{o.sub && <small>{o.sub}</small>}</span>
        </label>
      ))}
    </div>
  );
}

// Poradie a otázky ako v konfigurátore na granula.sk (granule-na-mieru), len bez mena psa.
const STEPS = 7;

/** Otázky o psovi po jednej obrazovke – hodnoty rovnaké ako v konfigurátore na granula.sk. */
export default function DogQuestions({ value, onChange, onDone, onBack }: {
  value: DogAnswers; onChange: (d: DogAnswers) => void; onDone: () => void; onBack: () => void;
}) {
  const [step, setStep] = useState(1);
  const [breedQ, setBreedQ] = useState(() => BREEDS.find((b) => b.id === value.breed)?.name ?? '');
  const [noAllergy, setNoAllergy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (p: Partial<DogAnswers>) => { setError(null); onChange({ ...value, ...p }); };
  const female = value.sex === 'fenka';

  // Rovnaký zoznam plemien ako konfigurátor na granula.sk (BREEDS z engine.js, v rovnakom poradí).
  const [breedOpen, setBreedOpen] = useState(false);
  const breedHits = useMemo(() => {
    const q = fold(breedQ.trim());
    const chosen = BREEDS.find((b) => b.id === value.breed);
    if (!q || (chosen && chosen.name === breedQ)) return BREEDS;
    return BREEDS.filter((b) => fold(b.name).includes(q));
  }, [breedQ, value.breed]);

  function go(n: number) {
    setError(null);
    setStep(n);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function next() {
    setError(null);
    if (step === 3 && !(toNum(value.kg) > 0)) return setError('Zadaj hmotnosť psa.');
    if (step === 3 && !(toNum(value.years || '0') > 0 || toNum(value.months || '0') > 0)) return setError('Doplň vek: aspoň roky alebo mesiace.');
    if (step === 6 && !noAllergy && value.allergies.length === 0) return setError('Vyber „Nemá alergie“ alebo suroviny, ktoré mu nesedia.');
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
  const toggleAllergy = (id: string) => {
    setNoAllergy(false);
    set({ allergies: value.allergies.includes(id) ? value.allergies.filter((x) => x !== id) : [...value.allergies, id] });
  };
  const canBePregnant = female && value.neutered === 'nie';

  const head = (title: string, lead: string) => (
    <>
      <p className="eyebrow">Krok 2 z 2 · Otázka {step} z {STEPS}</p>
      <h2 className="q-title" id={`q-${step}`} tabIndex={-1}>{title}</h2>
      <p className="q-lead">{lead}</p>
    </>
  );

  return (
    <form className="quiz" onSubmit={(e) => { e.preventDefault(); next(); }}>
      <div className="progress" role="progressbar" aria-label="Postup v otázkach" aria-valuemin={1} aria-valuemax={STEPS} aria-valuenow={step}>
        <span style={{ width: `${(step / STEPS) * 100}%` }} />
      </div>

      {step === 1 && (
        <>
          {head('Je to pes, alebo fenka?', 'Podľa toho sa ďalej pýtame na kastráciu a graviditu.')}
          <Rows name="sex" labelledBy="q-1" value={value.sex}
            onChange={(sex) => { set({ sex, pregnant: sex === 'pes' ? '' : value.pregnant }); go(2); }}
            options={[{ id: 'pes', label: 'Pes' }, { id: 'fenka', label: 'Fenka' }]} />
        </>
      )}

      {step === 2 && (
        <>
          {head('Aké je to plemeno?', 'Podľa plemena odhadneme veľkosť a dennú dávku.')}
          <div className="field">
            <label htmlFor="breed">Plemeno</label>
            <input id="breed" type="text" autoComplete="off" value={breedQ} autoFocus
              role="combobox" aria-expanded={breedOpen} aria-controls="breed-list" aria-autocomplete="list"
              onFocus={() => setBreedOpen(true)} onClick={() => setBreedOpen(true)}
              onKeyDown={(e) => { if (e.key === 'Escape') setBreedOpen(false); }}
              onBlur={() => setTimeout(() => setBreedOpen(false), 150)}
              onChange={(e) => { setBreedQ(e.target.value); setBreedOpen(true); set({ breed: '', breedSet: false }); }} placeholder="Napr. labrador, kríženec…" />
          </div>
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
              {breedHits.length === 0 && <li className="hint" style={{ padding: 12 }}>Plemeno sme nenašli. Pokračuj, veľkosť určíme podľa hmotnosti.</li>}
            </ul>
          )}
          <p className="hint">Plemeno nie je v zozname? Vyber kríženca podľa veľkosti, alebo pokračuj bez plemena.</p>
        </>
      )}

      {step === 3 && (
        <>
          {head('Koľko váži a koľko má rokov?', 'Z toho spočítame dennú dávku a životnú fázu: šteňa, dospelý alebo senior.')}
          <div className="field">
            <label htmlFor="kg">Hmotnosť (kg)</label>
            <input id="kg" type="text" inputMode="decimal" autoFocus value={value.kg.replace('.', ',')} placeholder="napr. 18"
              onChange={(e) => set({ kg: e.target.value.replace(',', '.').replace(/[^0-9.]/g, '') })} />
          </div>
          <div className="row2">
            <div className="field">
              <label htmlFor="years">Roky</label>
              <input id="years" type="text" inputMode="numeric" value={value.years} placeholder="napr. 4" onChange={(e) => set({ years: e.target.value.replace(/\D/g, '').slice(0, 2) })} />
            </div>
            <div className="field">
              <label htmlFor="months">Mesiace</label>
              <input id="months" type="text" inputMode="numeric" value={value.months} placeholder="0" onChange={(e) => set({ months: String(Math.min(11, +e.target.value.replace(/\D/g, '') || 0)).replace(/^0$/, '') })} />
            </div>
          </div>
        </>
      )}

      {step === 4 && (
        <>
          {head('Ako vyzerá bežný deň?', 'Na gauči potrebuje inú dávku než pri behu v lese.')}
          <Rows<Activity> name="activity" labelledBy="q-4" value={value.activity} onChange={(activity) => { set({ activity }); go(5); }} options={[
            { id: 'doma', label: 'Neaktívny', sub: 'menej ako 30 min pohybu denne' },
            { id: 'mesto', label: 'Mierne aktívny', sub: '30 min až 1 hod pohybu denne' },
            { id: 'sport', label: 'Aktívny', sub: '1 až 2 hod pohybu denne' },
            { id: 'praca', label: 'Super aktívny', sub: 'viac ako 2 hod pohybu denne' },
          ]} />
        </>
      )}

      {step === 5 && (
        <>
          {head('Ešte dve veci.', 'Obe menia, koľko energie denne spáli.')}
          <p className="field-title" id="t-neut">Je {female ? 'kastrovaná alebo sterilizovaná' : 'kastrovaný'}?</p>
          <Rows name="neutered" labelledBy="t-neut" value={value.neutered} onChange={(neutered) => set({ neutered, pregnant: neutered === 'ano' ? '' : value.pregnant })}
            options={[{ id: 'ano', label: 'Áno' }, { id: 'nie', label: 'Nie' }]} />
          {canBePregnant && (
            <>
              <p className="field-title" id="t-preg">Je gravidná?</p>
              <Rows name="pregnant" labelledBy="t-preg" value={value.pregnant} onChange={(pregnant) => set({ pregnant })} options={[
                { id: '', label: 'Nie' }, { id: 'early', label: 'Áno, prvých 6 týždňov' }, { id: 'late', label: 'Áno, posledné 3 týždne' },
              ]} />
            </>
          )}
          <p className="field-title" id="t-body">Postava</p>
          <Rows<Body> name="body" labelledBy="t-body" value={value.body} onChange={(body) => set({ body })} options={[
            { id: 'chudsi', label: 'Chudší', sub: 'rebrá vidno' },
            { id: 'akurat', label: 'Akurát', sub: 'rebrá nahmatáš' },
            { id: 'navyse', label: 'Kilo navyše', sub: 'rebrá ťažko nahmatáš' },
          ]} />
        </>
      )}

      {step === 6 && (
        <>
          {head(`Je na niečo ${female ? 'alergická' : 'alergický'}?`, 'Označ všetko, čo mu nesedí. Vo výsledku ťa na tieto suroviny upozorníme.')}
          <div className="chips" role="group" aria-labelledby="q-6">
            <label className="chip-opt">
              <input type="checkbox" checked={noAllergy} onChange={() => { setNoAllergy(!noAllergy); set({ allergies: [] }); }} />
              <span>Nemá alergie</span>
            </label>
          </div>
          <p className="hint">alebo označ, čo mu nesedí:</p>
          <div className="chips">
            {ALLERGY_OPTIONS.map((a) => (
              <label key={a.id} className="chip-opt">
                <input type="checkbox" checked={value.allergies.includes(a.id)} onChange={() => toggleAllergy(a.id)} />
                <span>{a.label}</span>
              </label>
            ))}
          </div>
        </>
      )}

      {step === 7 && (
        <>
          {head('Na čo sa máme zamerať?', 'Vyber všetko, čo platí. Podľa toho posúdime, ako sa krmivo hodí.')}
          <div className="chips" role="group" aria-labelledby="q-7">
            {FOCUS_OPTIONS.map((f) => (
              <label key={f.id} className="chip-opt">
                <input type="checkbox" checked={value.focus.includes(f.id)} onChange={() => toggleFocus(f.id)} />
                <span>{f.label}</span>
              </label>
            ))}
          </div>
        </>
      )}

      {error && <p className="error" role="alert">{error}</p>}
      <div className="q-nav">
        <button type="button" className="back" onClick={() => (step > 1 ? go(step - 1) : onBack())}>← Späť</button>
        <button className="btn" type="submit">{step < STEPS ? 'Ďalej' : 'Vyhodnotiť'}</button>
      </div>
    </form>
  );
}
