import Wizard from './components/Wizard';
import HowWeScore from './components/HowWeScore';

export default function Home() {
  return (
    <Wizard
      intro={
        <section className="hero">
          <p className="eyebrow">Krok 1 z 2</p>
          <h1>Čo je naozaj v miske tvojho psa?</h1>
          <p className="lead">
            Vyhľadaj krmivo, odpovedz na 7 krátkych otázok o psovi a uvidíš skóre zloženia, ako sa krmivo hodí tvojmu psovi a koľko mu dávať.
          </p>
          <p className="operator">Porovnávač prevádzkuje Granula. Naše recepty hodnotíme rovnakou verejnou metodikou ako všetky ostatné.</p>
          <HowWeScore />
        </section>
      }
    />
  );
}
