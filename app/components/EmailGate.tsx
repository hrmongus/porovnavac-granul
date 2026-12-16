'use client';
import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Turnstile, { turnstileEnabled } from './Turnstile';
import { CONSENT_MARKETING_TEXT, CONSENT_CONDITION_TEXT } from '@/lib/consent';
import { api } from '@/lib/base-path';
import { IconCheck } from './Icons';

/** Okno pred výsledkom: meno, e-mail a súhlas s marketingom sú povinné; políčko je vopred nezaškrtnuté. */
export default function EmailGate({ analysisId }: { analysisId: string }) {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false); // vždy nezaškrtnuté
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const onToken = useCallback((t: string | null) => setToken(t), []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!consent) { setError('Na zobrazenie výsledku potrebujeme tvoj súhlas so zasielaním noviniek.'); return; }
    setBusy(true);
    try {
      const r = await fetch(api('/api/lead'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ analysisId, name, email, consentMarketing: consent, turnstileToken: token }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error ?? 'Odoslanie sa nepodarilo.');
      router.push(`/vysledok/${analysisId}`);
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <form className="card gate stack" onSubmit={submit} aria-labelledby="gate-title">
      <span className="gate-badge" aria-hidden="true"><IconCheck size={26} /></span>
      <h2 className="q-title" id="gate-title">Výsledok je pripravený</h2>
      <p className="q-lead">Kam ti ho máme poslať? Po zadaní mena a e-mailu sa výsledok hneď zobrazí a kópiu nájdeš aj v schránke.</p>
      <div>
        <label htmlFor="gate-name">Tvoje meno</label>
        <input id="gate-name" type="text" required minLength={2} maxLength={120} autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor="gate-email">E-mail</label>
        <input id="gate-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <label className="checkbox">
        <input type="checkbox" required checked={consent} onChange={(e) => { setConsent(e.target.checked); if (e.target.checked) setError(null); }} />
        <span>{CONSENT_MARKETING_TEXT}</span>
      </label>
      <p className="hint">
        {CONSENT_CONDITION_TEXT} Viac v <Link href="/ochrana-udajov">zásadách ochrany osobných údajov</Link>.
      </p>
      <Turnstile onToken={onToken} />
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn" type="submit" disabled={busy || (turnstileEnabled && !token)}>
        {busy ? 'Odosielam…' : 'Zobraziť výsledok'}
      </button>
    </form>
  );
}
