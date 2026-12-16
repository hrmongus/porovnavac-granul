'use client';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import SourcePicker, { type Source } from './SourcePicker';
import DogQuestions, { EMPTY_DOG, toAnswers, type DogDraft } from './DogQuestions';
import EmailGate from './EmailGate';
import Turnstile from './Turnstile';
import FlowSteps from './FlowSteps';
import ProductImage from './ProductImage';
import { IconCheck } from './Icons';
import { api } from '@/lib/base-path';

type Step = 'vyber' | 'pes' | 'pocitam' | 'email';
interface Created { id: string; itemCount: number; marketCount: number; hasDose: boolean }

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const RING = 2 * Math.PI * 52;

function sourceName(s: Source | null): string {
  if (!s) return '';
  return s.kind === 'produkt' ? s.label : s.hint || 'Zloženie z vloženého textu';
}

/** Postup: výber granúl → otázky o psovi → vyhodnocovanie → meno a e-mail → výsledok. */
export default function Wizard({ intro, below }: { intro?: ReactNode; below?: ReactNode }) {
  const [step, setStep] = useState<Step>('vyber');
  const [source, setSource] = useState<Source | null>(null);
  const [dog, setDog] = useState<DogDraft>(EMPTY_DOG);
  const [created, setCreated] = useState<Created | null>(null);
  const [line, setLine] = useState(0);
  const [pct, setPct] = useState(0);
  const [finished, setFinished] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const waiting = useRef<ReturnType<typeof setInterval> | null>(null);
  const onToken = useCallback((t: string | null) => setToken(t), []);
  const consumeToken = useCallback(() => setResetKey((k) => k + 1), []);
  const router = useRouter();
  const [vetBusy, setVetBusy] = useState(false);
  const [vetError, setVetError] = useState<string | null>(null);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [step]);
  useEffect(() => () => { if (waiting.current) clearInterval(waiting.current); }, []);

  /** Veterinárna diéta: bez otázok o psovi a bez hodnotenia, rovno na zloženie. */
  async function showVet(s: Source) {
    setVetError(null);
    setVetBusy(true);
    try {
      const r = await fetch(api('/api/analyza'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vet: true,
          turnstileToken: token,
          ...(s.kind === 'produkt' ? { productId: s.productId } : { text: s.text, inputType: s.fromPhoto ? 'foto' : 'text', productHint: s.hint }),
        }),
      });
      const j = await r.json();
      consumeToken();
      if (!r.ok) throw new Error(j.error ?? 'Zloženie sa nepodarilo zobraziť.');
      router.push(`/vysledok/${j.id}`);
    } catch (err) {
      setVetError((err as Error).message);
      setVetBusy(false);
    }
  }

  async function evaluate() {
    if (!source) return;
    setError(null);
    setCreated(null);
    setLine(0);
    setPct(0);
    setFinished(false);
    setStep('pocitam');
    const started = Date.now();
    // kým odpovie server, kruh pomaly rastie k 60 %
    waiting.current = setInterval(() => setPct((p) => (p < 60 ? p + Math.max(0.6, (60 - p) * 0.06) : p)), 120);
    try {
      const r = await fetch(api('/api/analyza'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dog: toAnswers(dog),
          turnstileToken: token,
          ...(source.kind === 'produkt' ? { productId: source.productId } : { text: source.text, inputType: source.fromPhoto ? 'foto' : 'text', productHint: source.hint }),
        }),
      });
      const j = await r.json();
      consumeToken();
      if (!r.ok) throw new Error(j.error ?? 'Vyhodnotenie sa nepodarilo.');
      if (waiting.current) clearInterval(waiting.current);
      setCreated(j);
      // texty zodpovedajú tomu, čo sa naozaj počítalo
      const lines = j.hasDose ? 3 : 2;
      for (let i = 1; i <= lines; i++) {
        setLine(i);
        setPct(60 + Math.round((40 * i) / lines));
        await sleep(i < lines ? 950 : 500);
      }
      await sleep(Math.max(0, 3200 - (Date.now() - started)));
      setFinished(true);
      await sleep(900);
      setStep('email');
    } catch (err) {
      if (waiting.current) clearInterval(waiting.current);
      setError((err as Error).message);
      setStep('pes');
    }
  }

  const current = step === 'vyber' ? 1 : step === 'pes' ? 2 : 3;
  const shownPct = Math.min(100, Math.round(pct));
  const steps = [
    created ? `Čítam ${created.itemCount} ${created.itemCount === 1 ? 'zložku' : created.itemCount < 5 ? 'zložky' : 'zložiek'} zo zloženia` : 'Čítam zloženie z etikety',
    'Hodnotím každú zložku podľa metodiky',
    ...(!created || created.hasDose ? ['Počítam dennú dávku pre tvojho psa'] : []),
  ];

  return (
    <div className="stack flow-wrap">
      <FlowSteps current={current} />

      {step === 'vyber' && intro}
      {step === 'vyber' && (
        <SourcePicker token={token} consumeToken={consumeToken}
          onReady={(s) => { setSource(s); if (s.vet) showVet(s); else setStep('pes'); }} />
      )}
      {step === 'vyber' && vetBusy && <p className="hint" role="status">Pripravujem zloženie…</p>}
      {step === 'vyber' && vetError && <p className="error" role="alert">{vetError}</p>}
      {step === 'vyber' && below}

      {step === 'pes' && (
        <>
          {source && (
            <div className="food-card">
              {source.kind === 'produkt'
                ? <ProductImage url={source.image} brand={source.brand} size={48} />
                : <span className="pimg pimg-tile pimg-48" style={{ width: 48, height: 48 }} aria-hidden="true">Aa</span>}
              <p><span className="hint">Hodnotíme</span><br /><strong>{sourceName(source)}</strong></p>
              <button type="button" className="linklike" onClick={() => setStep('vyber')}>Zmeniť</button>
            </div>
          )}
          {error && <p className="error" role="alert">{error}</p>}
          <DogQuestions value={dog} onChange={setDog} onDone={evaluate} onBack={() => setStep('vyber')} />
        </>
      )}

      {step === 'pocitam' && (
        <div className={`card analyzing${finished ? ' finished' : ''}`} role="status" aria-live="polite">
          <div className="ring-wrap">
            <svg className="ring" viewBox="0 0 120 120" aria-hidden="true">
              <circle className="ring-bg" cx="60" cy="60" r="52" />
              <circle className="ring-fg" cx="60" cy="60" r="52" strokeDasharray={RING} strokeDashoffset={RING * (1 - shownPct / 100)} />
            </svg>
            <div className="ring-center">
              {finished
                ? <span className="ring-done"><IconCheck size={40} /></span>
                : source?.kind === 'produkt'
                  ? <ProductImage url={source.image} brand={source.brand} size={48} />
                  : <span className="ring-pct">{shownPct}%</span>}
            </div>
            <span className="orbit" aria-hidden="true"><i /><i /><i /></span>
          </div>
          <h2 className="q-title">{finished ? 'Hotovo' : 'Vyhodnocujem zloženie'}</h2>
          <p className="q-lead">{sourceName(source)}</p>
          <ol className="steps">
            {steps.map((t, i) => {
              const state = finished || i < line ? 'done' : i === line ? 'now' : 'todo';
              return (
                <li key={i} className={state} style={{ animationDelay: `${i * 120}ms` }}>
                  <span className="dot" aria-hidden="true">{state === 'done' && <IconCheck size={12} />}</span>{t}
                  <span className="visually-hidden">{state === 'done' ? ' (hotovo)' : state === 'now' ? ' (prebieha)' : ''}</span>
                </li>
              );
            })}
          </ol>
          <p className="hint center">Všetky krmivá hodnotíme rovnakým metrom, vrátane Granuly.</p>
        </div>
      )}

      {step === 'email' && created && <EmailGate analysisId={created.id} />}

      <Turnstile onToken={onToken} resetKey={resetKey} />
    </div>
  );
}
