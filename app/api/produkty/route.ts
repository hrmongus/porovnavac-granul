import { loadCatalog } from '@/lib/data';
import { searchCatalog } from '@/lib/search';

// GET /api/produkty        → celý zoznam aktívnych krmív (id, značka, názov, obrázok) na vyhľadávanie v prehliadači
// GET /api/produkty?q=…    → max. 10 návrhov (záloha, rovnaká logika ako v prehliadači)
export async function GET(req: Request) {
  const catalog = await loadCatalog();
  const q = new URL(req.url).searchParams.get('q');
  const list = q !== null ? searchCatalog(catalog, q) : catalog;
  const items = list.map(({ id, brand, name, image_url, vet }) => ({ id, brand, name, image_url, ...(vet ? { vet: true } : {}) }));
  return Response.json({ items }, {
    headers: {
      'Cache-Control': 'public, max-age=300',
      // CDN Netlify drží zoznam 10 min a počas obnovy vracia predchádzajúci – zoznam je hneď k dispozícii
      'Netlify-CDN-Cache-Control': 'public, s-maxage=600, stale-while-revalidate=86400',
      // to isté pre CDN Vercelu (porovnávač na Verceli, samostatná doména)
      'Vercel-CDN-Cache-Control': 'public, s-maxage=600, stale-while-revalidate=86400',
    },
  });
}
