// Záložné pravidlá pre zápisy zložiek, ktoré nie sú v ingredient_aliases.
// Presný prepis reference/ingredients_rules.py (metodika 2.1). Dáta pravidiel sú v rules-data.ts.
import { RULES, type RawRule } from './rules-data';

export type Color = 'zelena' | 'zlta' | 'oranzova' | 'cervena' | 'seda';

export interface Classified {
  key: string | null;
  name: string | null;
  category: string | null;
  classification: string | null;
  score: number | null;
  color: Color;
  explanation: string;
  sensitivity: string | null;
}

export function colorOf(score: number | null): Color {
  if (score === null) return 'seda';
  return score >= 90 ? 'zelena' : score >= 70 ? 'zlta' : score >= 50 ? 'oranzova' : 'cervena';
}

/** Ako Python: NFKD → len ASCII → lowercase. */
export function deacc(s: string): string {
  return s.normalize('NFKD').replace(/[^\x00-\x7f]/g, '').toLowerCase();
}

/** Ako Python str.strip(chars). */
export function stripChars(s: string, chars: string): string {
  let a = 0;
  let b = s.length;
  while (a < b && chars.includes(s[a])) a++;
  while (b > a && chars.includes(s[b - 1])) b--;
  return s.slice(a, b);
}

const rx = (p: string) => new RegExp(p);

interface DictRule {
  rx: RegExp;
  key: string;
  name: string;
  category: string;
  classification: string;
  score: number;
  explanation: string;
  sensitivity: string | null;
}

const toRule = (r: RawRule): DictRule => ({ ...r, rx: rx(r.rx) });
const D = RULES.D.map(toRule);
const EXTRA = RULES.EXTRA.map(toRule);
const PRE = RULES.PRE.map(toRule);
const INSECT_SPECIES = rx(RULES.INSECT_SPECIES);
const ANIMALS = RULES.ANIMALS.map((a) => ({ rx: rx(a.rx), name: a.name, allergen: a.allergen }));
const FISH_GENERIC = rx(RULES.FISH_GENERIC);
const POULTRY_GENERIC = rx(RULES.POULTRY_GENERIC);
const MEAT_GENERIC = rx(RULES.MEAT_GENERIC);
const MUSSEL = rx(RULES.MUSSEL);
const MILK = rx(RULES.MILK);
const BONES = rx(RULES.BONES);
const JUNK = rx(RULES.JUNK);
const MEAT_SCORES: Record<string, number> = RULES.MEAT_SCORES;
// Rovnaké poradie ako v Pythone: EXTRA[:4] + D[12:] + EXTRA[4:]
const LATE_RULES = [...EXTRA.slice(0, 4), ...D.slice(12), ...EXTRA.slice(4)];

type Form = 'cerstve' | 'susene' | 'maso' | 'vnutor' | 'hydrolyz' | 'bielkov' | 'muck' | 'tuk' | 'vyvar';

const cap1 = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
const fill = (tpl: string, v: Record<string, string>) => tpl.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? '');

/** Slovenský názov mäsovej zložky (prepis meat_name z Pythonu). */
function meatName(animal: string, form: Form): string {
  const f = RULES.ANIMAL_FORMS[animal];
  if (f[0] === 'adj') return cap1(fill(RULES.ADJ_FORMS[form], { a: f[1], af: f[2], am: f[3] }));
  return fill((f[0] === 'noun' ? RULES.INSECT_FORMS : RULES.NOUN_FORMS)[form], { n: f[1] });
}

function explainMeat(animal: string, form: Form): string {
  const kind = RULES.ANIMAL_FORMS[animal][0];
  if (form === 'tuk' && kind === 'fish') return RULES.FISH_OIL_EXPL;
  if (kind === 'noun' && ['maso', 'cerstve', 'susene', 'vnutor'].includes(form)) return RULES.INSECT_EXPL[animal];
  return RULES.MEAT_EXPL[form];
}

function genericName(kind: 'hydina' | 'ryba', form: Form): string {
  const [a, af, am] = RULES.GENERIC_FORMS[kind];
  return cap1(fill(RULES.GEN_FORMS[form], { a, af, am })) + ' (bez uvedenia druhu)';
}

function formOf(t: string): Form {
  if (/\btuk|olej|oil|\bfat|loj\b|sadl|mast\b|masti\b|lard/.test(t)) return 'tuk';
  if (/hydrolyz/.test(t)) return 'hydrolyz';
  if (/muck|moucka|meal/.test(t) && !/susen/.test(t)) return 'muck';
  if (/bielkovin|protein|proteín|bilkovin/.test(t)) return 'bielkov';
  if (/pecen(?!(a|y|ou)\b)|jater|jatr|srdc|zaludk|zaludok|ladvin|oblick|kidney|droby|vnutor|liver|heart|gizzard|tripe|bachor|pluc|slezin|krk[yu]|chrupav/.test(t)) return 'vnutor';
  if (/vyvar|omack|broth|stock|gravy|bujon/.test(t)) return 'vyvar';
  if (/cerstv|fresh|surov|mrazen|chlazen|vykost|deboned|raw/.test(t)) return 'cerstve';
  if (/susen|dehydr|dried|vysus/.test(t)) return 'susene';
  return 'maso';
}

function fromRule(r: DictRule): Classified {
  return {
    key: r.key, name: r.name, category: r.category, classification: r.classification,
    score: r.score, color: colorOf(r.score), explanation: r.explanation, sensitivity: r.sensitivity,
  };
}

/** Text položky pripravený pre pravidlá (bez zátvoriek, diakritiky, dávok). null = nadpis/zvyšok, nie zložka. */
export function ruleText(raw: string): string | null {
  let t = stripChars(deacc(raw.replace(/\([^)]*\)|\[[^\]]*\]/g, '')), ' .,:;*');
  t = t.replace(/\d+([.,]\d+)?\s*(%|mg\/kg|g\/kg|mg|iu|ie|m\.j\.)/g, '').trim();
  t = t.split(/\s*(?:\.\.\.|…)\s*/)[0].trim(); // orezaný text z e-shopu („… celý popis“)
  // „JUKA - znižuje zápach…“: reklamný dovetok za pomlčkou
  const dash = t.indexOf(' - ');
  if (dash >= 0) {
    const tail = t.slice(dash + 3).trim();
    if (tail.includes(' ') && JUNK.test(tail)) t = t.slice(0, dash).trim();
  }
  if (!t || JUNK.test(t) || t.length < 3) return null;
  return t;
}

export const UNKNOWN: Classified = {
  key: null, name: null, category: null, classification: null, score: null, color: 'seda',
  explanation: 'Túto zložku zatiaľ nemáme v databáze. Nehodnotíme ju a doplníme ju.', sensitivity: null,
};

/** Prepis classify() z Pythonu. null = položka sa ignoruje (nadpis, hmotnosť…). */
export function classify(raw: string): Classified | null {
  const r = classifyOnce(raw);
  // neznáma zložka so zátvorkou: skús ešte raz aj s obsahom zátvorky,
  // napr. „olej a tuky (slnečnicový olej, bravčový tuk)“, „mrazom sušená pečeň (jahňacia)“
  if (r !== null && r.key === null && /[(\[]/.test(raw)) {
    const r2 = classifyOnce(raw.replace(/[()\[\]]/g, ' '));
    if (r2 !== null && r2.key !== null) return r2;
  }
  return r;
}

function classifyOnce(raw: string): Classified | null {
  raw = raw.replace(/\bm[eě]ď/gi, 'medcu'); // meď (Cu) nie je med (cukor)
  const t = ruleText(raw);
  if (t === null) return null;
  // 1) nešpecifikované / umelé majú prednosť
  for (const r of D.slice(0, 12)) if (r.rx.test(t)) return fromRule(r);
  // 1x) zložky, ktoré by sa inak zamenili (svätojánsky chlieb ≠ pečivo, jelení loj)
  for (const r of PRE) if (r.rx.test(t)) return fromRule(r);
  // 1a) mliečne výrobky (aj kozie/ovčie mlieko) nie sú mäso
  if (MILK.test(t) && !/mas[oa]|maso/.test(t)) { const k = D.find((r) => r.key === 'mliecne'); if (k) return fromRule(k); }
  // 1b) zelenoústa mušľa = doplnok na kĺby, nie mäso
  if (MUSSEL.test(t)) { const k = D.find((r) => r.key === 'klby'); if (k) return fromRule(k); }
  // 1c) mleté kosti (aj „kosti z diviny“) nie sú mäso
  if (BONES.test(t)) { const k = EXTRA.find((r) => r.key === 'kosti'); if (k) return fromRule(k); }
  // 2) pomenované zviera
  const found = ANIMALS.find((a) => a.rx.test(t));
  let animal = found?.name ?? null;
  const allerg = found?.allergen ?? null;
  const isFishy = FISH_GENERIC.test(t);
  if (animal || POULTRY_GENERIC.test(t) || isFishy || MEAT_GENERIC.test(t)) {
    const f = formOf(t);
    if (animal) {
      // druh je uvedený v zátvorke, napr. „hmyz (larvy čiernej vojakovej muchy)“
      if (animal === 'nešpecifikovaný hmyz' && INSECT_SPECIES.test(deacc(raw))) animal = 'hmyz';
      const sc = RULES.ANIMAL_SCORES[animal]?.[f] ?? MEAT_SCORES[f];
      const name = meatName(animal, f);
      let expl = explainMeat(animal, f);
      expl += RULES.ANIMAL_NOTES[animal] ?? '';
      return {
        key: `${deacc(animal).replace(/ /g, '-')}-${f}`,
        name,
        category: f === 'tuk' ? 'tuk_olej' : 'maso',
        classification: ['cerstve', 'susene', 'maso', 'vnutor', 'tuk', 'vyvar'].includes(f) ? 'pomenovana' : 'spracovana',
        score: sc, color: colorOf(sc), explanation: expl, sensitivity: allerg ? 'kuracie' : null,
      };
    }
    if (POULTRY_GENERIC.test(t)) {
      const sc = RULES.POULTRY_SCORES[f] ?? RULES.POULTRY_SCORES['*'];
      return {
        key: `hydina-${f}`, name: genericName('hydina', f), category: f === 'tuk' ? 'tuk_olej' : 'maso', classification: 'spracovana',
        score: sc, color: colorOf(sc), sensitivity: 'kuracie',
        explanation: 'Hydina bez uvedenia druhu (kura, morka, kačica…). Je to živočíšny zdroj, ale presné zviera nevieme – pri alergii na kuracie to nie je možné vylúčiť.',
      };
    }
    if (isFishy) {
      const sc = RULES.FISH_SCORES[f] ?? RULES.FISH_SCORES['*'];
      return {
        key: `ryba-${f}`, name: genericName('ryba', f), category: f === 'tuk' ? 'tuk_olej' : 'maso', classification: 'spracovana',
        score: sc, color: colorOf(sc), sensitivity: null,
        explanation: 'Ryba bez uvedenia druhu. Je to živočíšny zdroj (pri oleji aj omega-3 mastných kyselín), ale nevieme, aké ryby to sú.',
      };
    }
    return {
      key: 'maso-nespecifikovane', name: 'Mäso bez uvedenia zvieraťa', category: 'zivocisny_vedlajsi_produkt',
      classification: 'nespecifikovana', score: 20, color: colorOf(20), sensitivity: null,
      explanation: 'Mäso bez uvedenia, z akého zvieraťa pochádza. Pri alergii sa nedá overiť a nie je jasná ani kvalita surovín.',
    };
  }
  // 3) ostatné zložky zo slovníka
  for (const r of LATE_RULES) if (r.rx.test(t)) return fromRule(r);
  return { ...UNKNOWN };
}
