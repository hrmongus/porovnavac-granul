/**
 * Porovnávač beží na samostatnej doméne (Vercel), od koreňa – bez prefixu.
 * Ak by sa raz vrátil pod cestu (napr. granula.sk/porovnavac), stačí nastaviť BASE_PATH = '/porovnavac'.
 * Next.js pridá basePath sám k <Link>, router.push a súborom v /_next; k fetch() a odkazom v e-mailoch nie – na to je api().
 */
export const BASE_PATH = '';

/** Cesta k vlastnému API s basePath, napr. api('/api/lead') → '/api/lead'. */
export function api(path: string): string {
  return BASE_PATH + path;
}
