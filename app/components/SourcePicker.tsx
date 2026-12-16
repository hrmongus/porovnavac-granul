'use client';
import { useEffect, useMemo, useState } from 'react';
import ProductImage from './ProductImage';
import { IconCamera, IconSearch, IconText } from './Icons';
import { displayName, nameWithoutBrand } from '@/lib/product-name';
import { normalizeSearch, searchCatalog } from '@/lib/search';
import { api } from '@/lib/base-path';

export type Source =
  | { kind: 'produkt'; productId: number; label: string; brand: string; image: string | null; vet: boolean }
  | { kind: 'text'; text: string; fromPhoto: boolean; hint: string; vet: boolean };

type Mode = 'hladat' | 'foto' | 'text';
interface Hit { id: number; brand: string; name: string; image_url: string | null; vet?: boolean }
interface CatalogHit extends Hit { search: string }

/** Zmenší fotku v prehliadači (rýchlejšie odoslanie, menej dát). */
async function downscale(file: File, maxSide = 2000): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error('toBlob'))), 'image/jpeg', 0.85));
}

export default function SourcePicker({ onReady, token, consumeToken }: {
  onReady: (s: Source) => void;
  token: string | null;
  consumeToken: () => void; // token je jednorazový – po použití sa vyžiada nový
}) {
  const [mode, setMode] = useState<Mode>('hladat');
  const [q, setQ] = useState('');
  const [catalog, setCatalog] = useState<CatalogHit[] | null>(null);
  const [picked, setPicked] = useState<Hit | null>(null);
  const [text, setText] = useState('');
  const [fromPhoto, setFromPhoto] = useState(false);
  const [hint, setHint] = useState('');
  const [vet, setVet] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Zoznam krmív sa načíta raz pri otvorení stránky; vyhľadáva sa v prehliadači bez požiadavky na server pri každom písmene.
  useEffect(() => {
    let alive = true;
    fetch(api('/api/produkty')).then((r) => r.json())
      .then((j: { items: Hit[] }) => { if (alive) setCatalog(j.items.map((h) => ({ ...h, search: normalizeSearch(`${h.brand} ${h.name}`) }))); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);
  // Najčastejšie značky v katalógu ako rýchly výber
  const brands = useMemo(() => {
    if (!catalog) return [];
    const count = new Map<string, number>();
    for (const h of catalog) count.set(h.brand, (count.get(h.brand) ?? 0) + 1);
    return [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([b]) => b);
  }, [catalog]);
  const hits: Hit[] | null = useMemo(
    () => (catalog && q.trim().length >= 2 ? searchCatalog(catalog, q) : null), [catalog, q]);

  // Neúspešné hľadanie (≥ 3 znaky, nič sa nenašlo, 1,5 s bez písania) sa anonymne uloží do fronty na doplnenie.
  useEffect(() => {
    const query = q.trim();
    if (query.length < 3 || hits === null || hits.length > 0) return;
    const t = setTimeout(() => {
      fetch(api('/api/nenaslo'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query }) }).catch(() => {});
    }, 1500);
    return () => clearTimeout(t);
  }, [q, hits]);

  function pick(h: Hit) {
    setError(null);
    setPicked(h);
  }

  function notFound(target: Mode) {
    if (!hint && q.trim().length >= 2) setHint(q.trim().slice(0, 200));
    setMode(target);
  }

  async function onPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append('foto', await downscale(file).catch(() => file), 'foto.jpg');
      if (token) fd.append('turnstileToken', token);
      const r = await fetch(api('/api/prepis'), { method: 'POST', body: fd });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error ?? 'Prepis sa nepodaril.');
      setText(j.text);
      setFromPhoto(true);
      setMode('text');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
      consumeToken();
      e.target.value = '';
    }
  }

  const shownHits = q.trim().length >= 2 ? hits : null;

  return (
    <div className="card picker stack">
      <div className="tabs" role="tablist" aria-label="Ako vybrať granule">
        {([['hladat', 'Vyhľadať', IconSearch], ['foto', 'Odfotiť obal', IconCamera], ['text', 'Vložiť text', IconText]] as const).map(([m, label, Icon]) => (
          <button key={m} type="button" role="tab" className="tab" aria-selected={mode === m} onClick={() => setMode(m)}><Icon size={16} />{label}</button>
        ))}
      </div>

      {mode === 'hladat' && !picked && (
        <div className="stack">
          <div>
            <label htmlFor="hladat" className="visually-hidden">Značka alebo názov krmiva</label>
            <div className="search search-lg">
              <IconSearch className="search-icon" size={20} />
              <input id="hladat" type="text" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Napíš značku alebo názov krmiva" />
            </div>
            {q.trim().length < 2 && brands.length > 0 && (
              <div className="quick">
                <span className="hint">Časté značky:</span>
                {brands.map((b) => <button key={b} type="button" className="quick-chip" onClick={() => setQ(b)}>{b}</button>)}
              </div>
            )}
          </div>
          {shownHits && shownHits.length > 0 && (
            <ul className="hits" role="listbox" aria-label="Návrhy">
              {shownHits.map((h) => (
                <li key={h.id}>
                  <button type="button" onClick={() => pick(h)}><ProductImage url={h.image_url} brand={h.brand} size={48} /><span><strong>{h.brand}</strong> {nameWithoutBrand(h.brand, h.name)}{h.vet && <span className="vet-badge">Veterinárna diéta</span>}</span></button>
                </li>
              ))}
            </ul>
          )}
          {shownHits && shownHits.length === 0 && <p className="hint">Nič sme nenašli. Skús iný názov alebo len značku.</p>}
          {catalog === null && q.trim().length >= 2 && (
            <div className="skeleton" role="status" aria-label="Načítavam zoznam krmív"><span /><span /><span /></div>
          )}
          <p className="hint">
            Krmivo v zozname nie je? <button type="button" className="linklike" onClick={() => notFound('foto')}>Odfoť zloženie</button> alebo{' '}
            <button type="button" className="linklike" onClick={() => notFound('text')}>ho vlož ako text</button>.
          </p>
        </div>
      )}

      {mode === 'hladat' && picked && (
        <div className="stack">
          <div className="picked-row"><ProductImage url={picked.image_url} brand={picked.brand} size={48} /><p className="picked"><span className="hint">Vybraté krmivo</span><br /><strong>{picked.brand}</strong> {nameWithoutBrand(picked.brand, picked.name)}</p></div>
          {picked.vet && (
            <div className="vet-warn" role="note">
              <p><strong>Toto krmivo je veterinárna diéta.</strong></p>
              <p>Je určené psom s konkrétnym ochorením a podáva sa na odporúčanie veterinára. Platia preň iné štandardy, preto ho nehodnotíme skóre ani vhodnosťou a neporovnávame ho. Ukážeme len zloženie bez hodnotenia. Či je pre tvojho psa vhodné, posúdi veterinár.</p>
            </div>
          )}
          <div className="row">
            <button type="button" className="btn" onClick={() => onReady({ kind: 'produkt', productId: picked.id, label: displayName(picked.brand, picked.name), brand: picked.brand, image: picked.image_url, vet: !!picked.vet })}>{picked.vet ? 'Zobraziť zloženie' : 'Pokračovať k otázkam'}</button>
            <button type="button" className="linklike" onClick={() => setPicked(null)}>Vybrať iné</button>
          </div>
        </div>
      )}

      {mode === 'foto' && (
        <div>
          <p className="field-title">Odfoť zloženie na obale <span className="hint">(časť „Zloženie“, ostro a celé)</span></p>
          <input id="foto" className="visually-hidden" type="file" accept="image/*" capture="environment" onChange={onPhoto} disabled={busy} />
          <label htmlFor="foto" className="btn file-btn" aria-disabled={busy}>{busy ? 'Prepisujem…' : 'Odfotiť alebo vybrať fotku'}</label>
          <p className="hint">AI z fotky iba prepíše text zloženia, nič nehodnotí. Fotku neukladáme. Text potom môžeš skontrolovať a opraviť.</p>
        </div>
      )}

      {mode === 'text' && (
        <div className="stack">
          <div>
            <label htmlFor="zlozenie">{fromPhoto ? 'Rozpoznaný text – skontroluj a prípadne oprav' : 'Text zloženia z obalu'}</label>
            <textarea id="zlozenie" value={text} maxLength={5000} onChange={(e) => setText(e.target.value)}
              placeholder="Napr.: Kuracie mäso sušené (30 %), ryža, kurací tuk, sušená repná dužina, ľanové semeno…" />
          </div>
          <div>
            <label htmlFor="hint">Aké granule to sú? <span className="hint">(značka a názov, nepovinné)</span></label>
            <input id="hint" type="text" maxLength={200} value={hint} onChange={(e) => setHint(e.target.value)} placeholder="Napr. Brit Care Adult Lamb" />
            <p className="hint">Pomôže nám doplniť krmivo do databázy.</p>
          </div>
          <label className="vet-check">
            <input type="checkbox" checked={vet} onChange={(e) => setVet(e.target.checked)} />
            <span>Je to veterinárna diéta <span className="hint">(krmivo na odporúčanie veterinára, napr. pri ochorení obličiek, pečene alebo trávenia)</span></span>
          </label>
          {vet && <p className="hint">Veterinárne diéty nehodnotíme skóre ani vhodnosťou. Ukážeme len zloženie bez hodnotenia.</p>}
          <button type="button" className="btn" disabled={text.trim().length < 3}
            onClick={() => onReady({ kind: 'text', text, fromPhoto, hint: hint.trim(), vet })}>{vet ? 'Zobraziť zloženie' : 'Pokračovať'}</button>
        </div>
      )}

      {error && <p className="error" role="alert">{error}</p>}
    </div>
  );
}
