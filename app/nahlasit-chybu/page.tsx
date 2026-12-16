import type { Metadata } from 'next';
import ReportForm from '@/app/components/ReportForm';

export const metadata: Metadata = { title: 'Nahlásiť chybu' };

export default async function ReportPage({ searchParams }: { searchParams: Promise<{ analyza?: string; vyrobca?: string; produkt?: string }> }) {
  const { analyza, vyrobca, produkt } = await searchParams;
  const analysisId = analyza && /^[0-9a-f-]{36}$/i.test(analyza) ? analyza : null;
  const productId = produkt && /^\d{1,9}$/.test(produkt) ? Number(produkt) : null;
  const manufacturer = vyrobca === '1';
  if (manufacturer) {
    return (
      <div className="stack">
        <h1>Oprava <span className="hl">zloženia</span></h1>
        <p className="lead">
          Ste výrobca a zloženie u nás nesedí s aktuálnym obalom? Pošlite nám správne zloženie alebo odkaz naň.
          Po overení ho opravíme, spravidla do 5 pracovných dní, a skóre sa prepočíta.
        </p>
        <ReportForm analysisId={analysisId} productId={productId} manufacturer />
      </div>
    );
  }
  return (
    <div className="stack">
      <h1>Nahlásiť <span className="hl">chybu</span></h1>
      <p className="lead">
        Našiel si nesprávne rozpoznanú alebo hodnotenú zložku, alebo chybu v texte? Napíš nám. Každé hlásenie preveríme.
      </p>
      <ReportForm analysisId={analysisId} />
    </div>
  );
}
