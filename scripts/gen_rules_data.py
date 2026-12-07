"""Vygeneruje lib/scoring/rules-data.ts z reference/ingredients_rules.py (aby boli pravidlá 1:1)."""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'reference'))
import ingredients_rules as r

def rule(t):
    rx, key, name, cat, cls, sc, expl, sens = t
    return dict(rx=rx, key=key, name=name, category=cat, classification=cls, score=sc, explanation=expl, sensitivity=sens)

data = dict(
    D=[rule(t) for t in r.D], EXTRA=[rule(t) for t in r.EXTRA], PRE=[rule(t) for t in r.PRE],
    ANIMALS=[dict(rx=a[0], name=a[1], allergen=a[2]) for a in r.ANIMALS],
    FISH_GENERIC=r.FISH_GENERIC, POULTRY_GENERIC=r.POULTRY_GENERIC, MEAT_GENERIC=r.MEAT_GENERIC,
    JUNK=r.JUNK.pattern, MILK=r.MILK, MUSSEL=r.MUSSEL, BONES=r.BONES, MEAT_SCORES=r.MEAT_SCORES, FAT_FISH=r.FAT_FISH,
    ANIMAL_SCORES=r.ANIMAL_SCORES, ANIMAL_NOTES=r.ANIMAL_NOTES, INSECT_SPECIES=r.INSECT_SPECIES, POULTRY_SCORES=r.POULTRY_SCORES, FISH_SCORES=r.FISH_SCORES,
    ANIMAL_FORMS=r.ANIMAL_FORMS, INSECT_EXPL=r.INSECT_EXPL, INSECT_FORMS=r.INSECT_FORMS, NOUN_FORMS=r.NOUN_FORMS, ADJ_FORMS=r.ADJ_FORMS,
    MEAT_EXPL=r.MEAT_EXPL, FISH_OIL_EXPL=r.FISH_OIL_EXPL, GENERIC_FORMS=r.GENERIC_FORMS, GEN_FORMS=r.GEN_FORMS,
)
out = os.path.join(ROOT, 'lib', 'scoring', 'rules-data.ts')
with open(out, 'w', encoding='utf-8') as f:
    f.write('// VYGENEROVANÉ zo reference/ingredients_rules.py skriptom scripts/gen_rules_data.py – needitovať ručne.\n')
    f.write('export interface RawRule { rx: string; key: string; name: string; category: string; classification: string; score: number; explanation: string; sensitivity: string | null }\n')
    f.write('export interface RulesData { D: RawRule[]; EXTRA: RawRule[]; PRE: RawRule[]; ANIMALS: { rx: string; name: string; allergen: string | null }[]; FISH_GENERIC: string; POULTRY_GENERIC: string; MEAT_GENERIC: string; JUNK: string; MILK: string; MUSSEL: string; BONES: string; MEAT_SCORES: Record<string, number>; FAT_FISH: Record<string, number>; ANIMAL_SCORES: Record<string, Record<string, number>>; ANIMAL_NOTES: Record<string, string>; INSECT_SPECIES: string; POULTRY_SCORES: Record<string, number>; FISH_SCORES: Record<string, number>; ANIMAL_FORMS: Record<string, string[]>; INSECT_EXPL: Record<string, string>; INSECT_FORMS: Record<string, string>; NOUN_FORMS: Record<string, string>; ADJ_FORMS: Record<string, string>; MEAT_EXPL: Record<string, string>; FISH_OIL_EXPL: string; GENERIC_FORMS: Record<string, string[]>; GEN_FORMS: Record<string, string> }\n')
    f.write('export const RULES: RulesData = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')
print('ok', out)
