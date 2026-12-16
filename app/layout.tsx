import type { Metadata } from 'next';
import Link from 'next/link';
import { Barlow, Barlow_Condensed } from 'next/font/google';
import './globals.css';
import Logo from './components/Logo';

// Vizuál „Prístroj“: Barlow na text, Barlow Condensed na nadpisy, čísla a štítky.
const barlow = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--font-barlow', display: 'swap' });
const barlowCond = Barlow_Condensed({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
  variable: '--font-barlow-cond',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: 'Porovnávač granúl', template: '%s · Porovnávač granúl' },
  description: 'Rozbor zloženia granúl pre psov podľa verejnej metodiky. Hodnotí iba zložky z textu zloženia, nie značky.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sk" className={`${barlow.variable} ${barlowCond.variable}`}>
      <body>
        <header className="site-header">
          <div className="wrap">
            <Link href="/" className="brand" aria-label="Porovnávač granúl, nástroj od Granula.sk – úvod">
              <Logo />
            </Link>
            <nav className="nav" aria-label="Hlavná navigácia">
              <Link href="/metodika">Metodika</Link>
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <div className="foot-brand">
              <Logo small onDark />
              <p>Porovnávač prevádzkuje Granula. Hodnotí iba text zloženia podľa rovnakých pravidiel pre všetky krmivá vrátane našich.</p>
            </div>
            <p className="links">
              <a href="https://www.granula.sk">granula.sk</a>
              <Link href="/metodika">Metodika</Link>
              <Link href="/ochrana-udajov">Ochrana osobných údajov</Link>
              <Link href="/nahlasit-chybu">Nahlásiť chybu</Link>
            </p>
            <p className="legal">Spark Link, s. r. o. (Granula) · IČO 55615597 · Lermontovova 911/3, 811 05 Bratislava</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
