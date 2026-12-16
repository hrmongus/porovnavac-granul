import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter, Montserrat } from 'next/font/google';
import './globals.css';

// Inter pre text (čistý, „klinický“ vzhľad A+), Montserrat len pre logo Granula.
const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter', display: 'swap' });
const montserrat = Montserrat({
  subsets: ['latin', 'latin-ext'],
  weight: ['900'],
  style: ['italic'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: 'Analyzér zloženia granúl', template: '%s · Analyzér zloženia granúl' },
  description: 'Rozbor zloženia granúl pre psov podľa verejnej metodiky. Hodnotí iba zložky z textu zloženia, nie značky.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sk" className={`${inter.variable} ${montserrat.variable}`}>
      <body>
        <header className="site-header">
          <div className="wrap">
            <Link href="/" className="brand" aria-label="Analyzér zloženia, nástroj od Granula.sk – úvod">
              <span className="logo" aria-hidden="true">GRANULA!</span>
              <span className="brand-text">
                <span className="brand-name">Analyzér zloženia</span>
                <span className="brand-by">nástroj od Granula.sk</span>
              </span>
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
              <span className="logo small" aria-hidden="true">GRANULA!</span>
              <p>Analyzér prevádzkuje Granula. Hodnotí iba text zloženia podľa rovnakých pravidiel pre všetky krmivá vrátane našich.</p>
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
