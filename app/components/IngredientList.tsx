'use client';
import { useState } from 'react';
import { chipText, sensitivityNote } from '@/lib/result';
import type { AnalyzedItem } from '@/lib/scoring/analyze';

const nn = (n: number) => String(n).padStart(2, '0');

const norm = (s: string) =>
  s.replace(/\([^)]*\)|\[[^\]]*\]/g, '').replace(/\d+([.,]\d+)?\s*%/g, '')
    .normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** Zoznam zložiek: každý riadok je tlačidlo, ktoré rozbalí vysvetlenie. Prvá zložka je rozbalená hneď. */
export default function IngredientList({ items, neutral = false }: { items: AnalyzedItem[]; neutral?: boolean }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set(items.length ? [items[0].position] : []));
  const allOpen = items.length > 0 && open.size === items.length;
  const toggle = (pos: number) => setOpen((s) => {
    const n = new Set(s);
    if (n.has(pos)) n.delete(pos); else n.add(pos);
    return n;
  });

  // Veterinárna diéta: len zložky v poradí z etikety, bez farieb a bez vysvetlení (tie obsahujú hodnotenie).
  if (neutral) {
    return (
      <ol className="ing-list ing-plain" aria-label="Zložky v poradí z etikety">
        {items.map((it) => (
          <li key={it.position} className="ing">
            <span className="pos" aria-hidden="true">{nn(it.position)}</span>
            <span className="ing-main">
              <span className="raw"><span className="visually-hidden">{it.position}. </span>{it.raw}</span>
              {it.name && norm(it.name) !== norm(it.raw) && <span className="name">{it.name}</span>}
            </span>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <div className="stack">
      <button type="button" className="btn secondary toggle-all" aria-pressed={allOpen}
        onClick={() => setOpen(allOpen ? new Set() : new Set(items.map((it) => it.position)))}>
        {allOpen ? 'Zbaliť všetky' : 'Rozbaliť všetky vysvetlenia'}
      </button>
      <ol className="ing-list" aria-label="Zložky v poradí z etikety">
        {items.map((it) => {
          const isOpen = open.has(it.position);
          const id = `zlozka-${it.position}`;
          const showName = it.name && norm(it.name) !== norm(it.raw);
          const note = sensitivityNote(it.sensitivity, it.explanation);
          return (
            <li key={it.position} className={`ing${isOpen ? ' open' : ''}`}>
              <button type="button" className="ing-toggle" aria-expanded={isOpen} aria-controls={id} onClick={() => toggle(it.position)}>
                <span className="pos" aria-hidden="true">{nn(it.position)}</span>
                <span className={`sem c-${it.color}`} aria-hidden="true" />
                <span className="ing-main">
                  <span className="raw"><span className="visually-hidden">{it.position}. </span>{it.raw}</span>
                  {showName && <span className="name">{it.name}</span>}
                  {!neutral && it.trace && it.color !== 'cervena' && <span className="ing-trace">stopové množstvo – na skóre nemá vplyv</span>}
                  <span className="ing-more" aria-hidden="true">{isOpen ? 'Skryť' : 'Čo to je?'}</span>
                </span>
                <span className="ing-side">
                  {!neutral && <span className="ing-score">{chipText(it.color, it.score)}</span>}
                  <svg className="ing-arrow" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
                </span>
              </button>
              <div id={id} className="expl" hidden={!isOpen}>
                {it.explanation}{note && ` ${note}`}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
