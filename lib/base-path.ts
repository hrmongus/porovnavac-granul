/**
 * Analyzér beží na granula.sk/porovnavac (web granula.sk na Verceli ho cez rewrite preposiela na Netlify).
 * Next.js pridá basePath sám k <Link>, router.push a súborom v /_next; k fetch() a odkazom v e-mailoch nie – na to je api().
 */
export const BASE_PATH = '/porovnavac';

/** Cesta k vlastnému API s basePath, napr. api('/api/lead') → '/porovnavac/api/lead'. */
export function api(path: string): string {
  return BASE_PATH + path;
}
