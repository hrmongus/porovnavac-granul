import { loadReferenceData } from '@/lib/data';
import { searchCatalog } from '@/lib/search';

// GET /api/produkty        → celý zoznam aktívnych krmív (id, značka, názov, obrázok) na vyhľadávanie v prehliadači
// GET /api/produkty?q=…    → max. 10 návrhov (záloha, rovnaká logika ako v prehliadači)
export async function GET(req: Request) {
  const { catalog } = await loadReferenceData();
  const q = new URL(req.url).searchParams.get('q');
  const list = q !== null ? searchCatalog(catalog, q) : catalog;
  const items = list.map(({ id, brand, name, image_url }) => ({ id, brand, name, image_url }));
  return Response.json({ items }, {
    headers: { 'Cache-Control': 'public, max-age=300, s-maxage=600, stale-while-revalidate=86400' },
  });
}
