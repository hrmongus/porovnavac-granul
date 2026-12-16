import Wizard from './components/Wizard';
import HomeSections from './components/HomeSections';
import { IconClock, IconInfo, IconScale, IconBowl } from './components/Icons';

export const revalidate = 3600;

export default function Home() {
  return (
    <Wizard
      intro={
        <section className="hero" id="zaciatok">
          <p className="eyebrow hero-eyebrow">Zadarmo / bez registrácie</p>
          <h1>Čo je naozaj v miske <span className="hl">tvojho psa?</span></h1>
          <p className="lead">
            Vyhľadaj krmivo a odpovedz na 7 krátkych otázok. Uvidíš skóre zloženia, či sa krmivo hodí tvojmu psovi a koľko mu dávať denne.
          </p>
          <ul className="perks">
            <li><IconClock size={16} /> Zadarmo, asi za 2 minúty</li>
            <li><IconScale size={16} /> Rovnaká metodika pre všetky krmivá</li>
            <li><IconBowl size={16} /> Denná dávka pre tvojho psa</li>
          </ul>
        </section>
      }
      below={
        <>
          <p className="operator"><IconInfo size={16} /> <span>Porovnávač prevádzkuje Granula. Naše recepty hodnotíme rovnakou verejnou metodikou ako všetky ostatné.</span></p>
          <HomeSections />
        </>
      }
    />
  );
}
