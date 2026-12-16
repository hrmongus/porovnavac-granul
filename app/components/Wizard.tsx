'use client';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import SourcePicker, { type Source } from './SourcePicker';
import DogQuestions, { EMPTY_DOG } from './DogQuestions';
import EmailGate from './EmailGate';
import Turnstile from './Turnstile';
import type { DogAnswers } from '@/lib/dog/engine';
import { api } from '@/lib/base-path';

type Step = 'vyber' | 'pes' | 'pocitam' | 'email';
interface Created { id: string; itemCount: number; marketCount: number; hasDose: boolean }

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Postup: výber granúl → otázky o psovi → vyhodnocovanie → meno a e-mail → výsledok. */
export default function Wizard({ intro }: { intro?: ReactNode }) {
  const [step, setStep] = useState<Step>('vyber');
  const [source, setSource] = useState<Source | null>(null);
  const [dog, setDog] = useState<DogAnswers>(EMPTY_DOG);
  const [created, setCreated] = useState<Created | null>(null);
  const [line, setLine] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const onToken = useCallback((t: string | null) => setToken(t), []);
  const consumeToken = useCallback(() => setResetKey((k) => k + 1), []);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [step]);

  async function evaluate() {
    if (!source) return;
    setError(null);
    setCreated(null);
    setLine(0);
    setStep('pocitam');
    const started = Date.now();
    try {
      const r = await fetch(api('/api/analyza'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dog,
          turnstileToken: token,
          ...(source.kind === 'produkt' ? { productId: source.productId } : { text: source.text, inputType: source.fromPhoto ? 'foto' : 'text', productHint: source.hint }),
        }),
      });
      const j = await r.json();
      consumeToken();
      if (!r.ok) throw new Error(j.error ?? 'Vyhodnotenie sa nepodarilo.');
      setCreated(j);
      // animácia trvá 3–5 s; texty zodpovedajú tomu, čo sa naozaj počítalo
      const lines = j.hasDose ? 3 : 2;
      for (let i = 1; i <= lines; i++) { setLine(i); await sleep(i < lines ? 1100 : 600); }
      await sleep(Math.max(0, 3500 - (Date.now() - started)));
      setStep('email');
    } catch (err) {
      setError((err as Error).message);
      setStep('pes');
    }
  }

  return (
    <div className="stack">
      {step === 'vyber' && intro}
      {step === 'vyber' && (
        <SourcePicker token={token} consumeToken={consumeToken} onReady={(s) => { setSource(s); setStep('pes'); }} />
      )}

      {step === 'pes' && (
        <>
          {source && <p className="picked-bar">Krmivo: <strong>{source.kind === 'produkt' ? source.label : source.hint || 'zloženie z textu'}</strong> <button type="button" className="linklike" onClick={() => setStep('vyber')}>Zmeniť</button></p>}
          {error && <p className="error" role="alert">{error}</p>}
          <DogQuestions value={dog} onChange={setDog} onDone={evaluate} onBack={() => setStep('vyber')} />
        </>
      )}

      {step === 'pocitam' && (
        <div className="card analyzing" role="status" aria-live="polite">
          <div className="indeterminate" aria-hidden="true"><span /></div>
          <p className="eyebrow">Chvíľku strpenia</p>
          <h2 className="q-title">Vyhodnocujem zloženie</h2>
          {source && <p className="q-lead">{source.kind === 'produkt' ? source.label : source.hint || 'Zloženie z vloženého textu'}</p>}
          <ol className="steps">
            {[
              created ? `Čítam ${created.itemCount} ${created.itemCount === 1 ? 'zložku' : created.itemCount < 5 ? 'zložky' : 'zložiek'}` : 'Čítam zloženie',
              'Hodnotím každú zložku podľa metodiky',
              ...(!created || created.hasDose ? ['Počítam dennú dávku pre tvojho psa'] : []),
            ].map((t, i) => {
              const state = i < line ? 'done' : i === line ? 'now' : 'todo';
              return (
                <li key={i} className={state}>
                  <span className="dot" aria-hidden="true" />{t}
                  <span className="visually-hidden">{state === 'done' ? ' (hotovo)' : state === 'now' ? ' (prebieha)' : ''}</span>
                </li>
              );
            })}
          </ol>
          <p className="hint">Všetky krmivá hodnotíme rovnakým metrom, vrátane Granuly.</p>
        </div>
      )}

      {step === 'email' && created && <EmailGate analysisId={created.id} />}

      <Turnstile onToken={onToken} resetKey={resetKey} />
    </div>
  );
}
