import { loadReferenceData, publicClient } from '@/lib/data';
import { jsonError } from '@/lib/server/guard';
import { compositionView } from '@/lib/v2/zlozenie';
import { withVetColumn } from '@/lib/vet';

// Verejné zloženie s hodnotením zložiek (porovnanie na granula.sk). Bez psa, bez e-mailu, bez AI.
// GET /api/zlozenie?id=123   → jedno krmivo zo zoznamu
// GET /api/zlozenie?granula  → všetky receptúry Granula
const CACHE = {
  'Cache-Control': 'public, max-age=600',
  'Vercel-CDN-Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
  'Netlify-CDN-Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
};

type Row = { id: number; name: string; composition_raw: string | null; composition_date: string | null; source_url: string | null; image_url: string | null; brands: { name: string } | null; veterinarna_dieta?: boolean | null };
const SELECT = 'id, name, composition_raw, composition_date, source_url, image_url, brands!inner(name, is_granula)';

export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const ref = await loadReferenceData();
  const sb = publicClient();
  const toView = (p: Row) => compositionView({
    id: p.id, brand: p.brands?.name ?? '', name: p.name, image_url: p.image_url, composition_raw: p.composition_raw ?? '',
    composition_date: p.composition_date, source_url: p.source_url, vet: p.veterinarna_dieta === true,
  }, ref.aliases);

  if (params.has('granula')) {
    const { data, error } = await sb.from('products').select(SELECT).eq('brands.is_granula', true).order('id');
    if (error) return jsonError('Receptúry sa nepodarilo načítať.', 500);
    const items = ((data ?? []) as unknown as Row[]).filter((p) => p.composition_raw).map(toView);
    return Response.json({ items }, { headers: CACHE });
  }

  const id = Number(params.get('id'));
  if (!Number.isInteger(id) || id <= 0) return jsonError('Chýba id krmiva.');
  const data = await withVetColumn(async (vet) => {
    const { data: row, error } = await sb.from('products')
      .select(`id, name, composition_raw, composition_date, source_url, image_url, brands(name)${vet}`).eq('id', id).maybeSingle();
    if (error) throw new Error(error.message);
    return row as unknown as Row | null;
  }).catch(() => null);
  if (!data || !data.composition_raw) return jsonError('Krmivo sa nenašlo.', 404);
  return Response.json(toView(data), { headers: CACHE });
}
