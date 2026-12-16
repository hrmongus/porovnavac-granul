import { IconCheck } from './Icons';

const ITEMS = ['Krmivo', 'Pes', 'Výsledok'];

/** Tri kroky celého postupu, aby bolo vždy jasné, kde človek je a koľko ešte zostáva. */
export default function FlowSteps({ current }: { current: 1 | 2 | 3 }) {
  return (
    <ol className="flow" aria-label="Postup">
      {ITEMS.map((t, i) => {
        const n = i + 1;
        const st = n < current ? 'done' : n === current ? 'now' : 'todo';
        return (
          <li key={t} className={st} aria-current={st === 'now' ? 'step' : undefined}>
            <span className="flow-dot" aria-hidden="true">{st === 'done' ? <IconCheck size={14} /> : n}</span>
            <span className="flow-label">{t}</span>
            {st === 'done' && <span className="visually-hidden"> (hotovo)</span>}
          </li>
        );
      })}
    </ol>
  );
}
