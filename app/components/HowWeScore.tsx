import Link from 'next/link';

/** Hlavné parametre hodnotenia a ich váha priamo pri výsledkoch a vyhľadávaní (zákon 108/2024, § 11 ods. 6 písm. b). */
export default function HowWeScore() {
  return (
    <details className="how">
      <summary>Ako hodnotíme</summary>
      <ul>
        <li>Hodnotíme len text zloženia na obale, rovnakými pravidlami pre všetky krmivá vrátane Granuly.</li>
        <li>Každá zložka dostane 0 až 100 bodov podľa kvality a pôvodu suroviny.</li>
        <li>Skóre krmiva: kvalita surovín 55 % (prvé zložky vážia najviac), mäso v hotových granulách 20 %, spracovanosť 10 %, transparentnosť 15 %.</li>
        <li>Každá červená zložka mimo prvých piatich ubere 3 body (najviac 15). Červená zložka medzi prvými piatimi obmedzí skóre na 49, umelé farbivo, syntetický konzervant alebo cukor na 69.</li>
      </ul>
      <p><Link href="/metodika">Celá metodika →</Link></p>
    </details>
  );
}
