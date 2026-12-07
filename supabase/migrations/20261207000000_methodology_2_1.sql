-- Metodika 2.1 (7. 12. 2026): úprava hodnotenia surovín podľa odborných poznámok.
-- Len nový riadok v methodology_versions; skóre zložiek a produktov nastavujú dátové súbory v supabase/data/.
insert into public.methodology_versions (version, published_at, changelog, rules) values (
  '2.1', date '2026-12-07',
  'Farba zložky hodnotí len kvalitu a pôvod suroviny, množstvo sa započíta v celkovom skóre. '
  'Dobré zložky v stopovom množstve (pod 0,5 %, alebo bez percenta za minerálmi) sa nezapočítajú; červené škodia aj v malom množstve: '
  '−3 body za každú červenú zložku mimo prvých piatich (max. −15). '
  'Transparentnosť: pôvod a uvedené percento pri všetkých započítaných zložkách (tuky a oleje bez povinného percenta). '
  'Múčky, sušené a hydrolyzované bielkoviny 30 (bez druhu 20–25), kuracie o stupeň nižšie (mäso 78, tuk a vývar 58), '
  'hmyz bez uvedenia druhu 58, strukoviny a rastlinné proteíny 30, prírodné arómy 30, slnečnicový a repkový olej 58, '
  'ľan a konope 92, ostatné rastlinné oleje 78; pomenované živočíšne tuky, vývary, batáty, vláknina, íly, minerály, bylinky, '
  'yucca, riasy, kvasnice a lecitín 92.',
  '{
    "parts": {"quality": 0.55, "meat": 0.20, "processing": 0.10, "transparency": 0.15},
    "quality": {"position_weights": [30,20,15,10,8], "rest_weight": 17,
                "trace": "dobrá zložka pod 0,5 % alebo bez percenta za prvým minerálom/vitamínom sa nezapočíta"},
    "meat": {"full_at_percent": 50, "undeclared_points": 30, "fresh_dry_matter": 0.25, "other_dry_matter": 0.9},
    "processing": {"points": "100 - 2 × váhový podiel spracovaných surovín (%)"},
    "transparency": {"named_all": 0.5, "percent_all_except_fats": 0.5},
    "red_penalty": {"per_item_outside_top5": 3, "max": 15},
    "bands": {"zelena": [90,100], "zlta": [70,89], "oranzova": [50,69], "cervena": [0,49]},
    "caps": [
      {"if": "cervena zlozka medzi prvymi 5", "max": 49},
      {"if": "farbiva | synteticke konzervanty | cukor kdekolvek", "max": 69}
    ],
    "verdicts": {"90": "Výborné zloženie", "70": "Kvalitné zloženie", "50": "Slabšia kvalita zloženia", "0": "Nekvalitné zloženie"},
    "carbs_scored": false,
    "additives_scored": false
  }'::jsonb
) on conflict (version) do nothing;
