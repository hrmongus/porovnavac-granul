'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Turnstile, { turnstileEnabled } from './Turnstile';
import { api } from '@/lib/base-path';

/** Sekcia pre predajcov a výrobcov s formulárom v okne. Správa ide e-mailom, adresa príjemcu je len na serveri. */
export default function PartnerSection() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [role, setRole] = useState<'predajca' | 'vyrobca'>('predajca');
  const [f, setF] = useState({ name: '', company: '', email: '', phone: '', message: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [opened, setOpened] = useState(false);
  const onToken = useCallback((t: string | null) => setToken(t), []);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    const onClick = (e: MouseEvent) => { if (e.target === d) d.close(); }; // klik mimo okna ho zavrie
    d.addEventListener('click', onClick);
    return () => d.removeEventListener('click', onClick);
  }, []);

  function open() {
    setOpened(true);
    dlg.current?.showModal();
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const r = await fetch(api('/api/partner'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, role, turnstileToken: token }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error ?? 'Odoslanie sa nepodarilo.');
      setDone(true);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="h-sec h-partner" aria-labelledby="h-partner">
      <div>
        <p className="eyebrow">Pre predajcov a výrobcov</p>
        <h2 id="h-partner">Ste predajca alebo výrobca?</h2>
        <p className="h-p">Kontaktujte nás a pridajte porovnávač na svoj e-shop zdarma. Zákazníci si pri nákupe overia zloženie podľa rovnakej verejnej metodiky.</p>
      </div>
      <button type="button" className="btn kobalt" onClick={open}>Kontaktovať nás</button>

      <dialog ref={dlg} className="p-dlg" aria-labelledby="p-title">
        <div className="p-box">
          <button type="button" className="p-x" onClick={() => dlg.current?.close()} aria-label="Zavrieť">×</button>
          {done ? (
            <div className="stack" role="status">
              <h3 id="p-title">Ďakujeme, správa je odoslaná</h3>
              <p className="h-p">Ozveme sa vám na e-mail {f.email}.</p>
              <button type="button" className="btn secondary" onClick={() => dlg.current?.close()}>Zavrieť</button>
            </div>
          ) : (
            <form className="stack" onSubmit={submit}>
              <h3 id="p-title">Porovnávač na váš e-shop</h3>
              <div className="p-roles" role="radiogroup" aria-label="Kto ste">
                <label className={role === 'predajca' ? 'on' : ''}><input type="radio" name="p-role" checked={role === 'predajca'} onChange={() => setRole('predajca')} /> Predajca / e-shop</label>
                <label className={role === 'vyrobca' ? 'on' : ''}><input type="radio" name="p-role" checked={role === 'vyrobca'} onChange={() => setRole('vyrobca')} /> Výrobca</label>
              </div>
              <div><label htmlFor="p-name">Meno</label><input id="p-name" type="text" required minLength={2} maxLength={120} autoComplete="name" value={f.name} onChange={set('name')} /></div>
              <div><label htmlFor="p-company">Firma alebo adresa e-shopu</label><input id="p-company" type="text" required minLength={2} maxLength={200} autoComplete="organization" value={f.company} onChange={set('company')} /></div>
              <div><label htmlFor="p-email">E-mail</label><input id="p-email" type="email" required maxLength={320} autoComplete="email" value={f.email} onChange={set('email')} /></div>
              <div><label htmlFor="p-phone">Telefón <span className="hint">(nepovinné)</span></label><input id="p-phone" type="text" inputMode="tel" maxLength={40} autoComplete="tel" value={f.phone} onChange={set('phone')} /></div>
              <div><label htmlFor="p-msg">Správa <span className="hint">(nepovinné)</span></label><textarea id="p-msg" className="p-msg" maxLength={1900} value={f.message} onChange={set('message')} /></div>
              {opened && <Turnstile onToken={onToken} />}
              {error && <p className="error" role="alert">{error}</p>}
              <button className="btn" type="submit" disabled={busy || (turnstileEnabled && !token)}>{busy ? 'Odosielam…' : 'Odoslať'}</button>
              <p className="hint">Údaje použijeme len na odpoveď na vašu správu. <Link href="/ochrana-udajov">Ochrana osobných údajov</Link></p>
            </form>
          )}
        </div>
      </dialog>
    </section>
  );
}
