import type React from 'react';
/** Ručičkový ukazovateľ 0–100 (vizuál „Prístroj“): sivá stupnica, kobaltová výplň po hodnotu, oranžová ručička, pásma semaforu. */
const CX = 100, CY = 100, R = 82;

function pt(v: number, r = R): [number, number] {
  const a = Math.PI * (1 - Math.min(100, Math.max(0, v)) / 100);
  return [+(CX + r * Math.cos(a)).toFixed(2), +(CY - r * Math.sin(a)).toFixed(2)];
}
function arc(from: number, to: number, r = R): string {
  const [x1, y1] = pt(from, r);
  const [x2, y2] = pt(to, r);
  return `M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}`;
}

// Pásma podľa metodiky: 0–49 červená, 50–69 oranžová, 70–89 žltá, 90–100 zelená.
const ZONES = [
  { from: 0, to: 49.5, cls: 'z-cervena' },
  { from: 49.5, to: 69.5, cls: 'z-oranzova' },
  { from: 69.5, to: 89.5, cls: 'z-zlta' },
  { from: 89.5, to: 100, cls: 'z-zelena' },
];

/** live: ručička sa plynulo otáča podľa hodnoty (napr. priebeh vyhodnocovania), inak sa pri zobrazení raz vychýli z nuly. */
export default function Gauge({ value, label = 'zo 100', size = 'lg', live = false, unit }: {
  value: number | null; label?: string; size?: 'lg' | 'sm'; live?: boolean; unit?: string;
}) {
  const v = value ?? 0;
  const [nx, ny] = pt(live ? 0 : v, 58);
  return (
    <div className={`gauge gauge-${size}${live ? ' gauge-live' : ''}`}>
      <svg viewBox="0 0 200 112" aria-hidden="true" focusable="false">
        {ZONES.map((z) => <path key={z.cls} className={`g-zone ${z.cls}`} d={arc(z.from, z.to, 96)} />)}
        <path className="g-track" d={arc(0, 100)} />
        {value !== null && v > 0 && <path className="g-fill" d={arc(0, v)} />}
        {[0, 25, 50, 75, 100].map((t) => {
          const [a, b] = pt(t, 70);
          const [c, d] = pt(t, 64);
          return <path key={t} className="g-tick" d={`M${a} ${b} L${c} ${d}`} />;
        })}
        {value !== null && (
          <g className={live ? 'g-needle-g live' : 'g-needle-g'}
            style={(live
              ? { transformOrigin: `${CX}px ${CY}px`, transform: `rotate(${1.8 * v}deg)` }
              : { transformOrigin: `${CX}px ${CY}px`, '--from': `${-1.8 * v}deg` }) as React.CSSProperties}>
            <path className="g-needle" d={`M${CX} ${CY} L${nx} ${ny}`} />
          </g>
        )}
        <rect className="g-hub" x={CX - 6} y={CY - 6} width="12" height="12" />
      </svg>
      <div className="gauge-read">
        <span className="gauge-num">{value ?? '–'}{unit && <small>{unit}</small>}</span>
        <span className="gauge-label">{label}</span>
      </div>
    </div>
  );
}
