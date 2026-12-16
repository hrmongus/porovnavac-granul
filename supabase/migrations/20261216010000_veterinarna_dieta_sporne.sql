-- Sporný zoznam veterinárnych diét, rozhodnutie zo 16. 12. 2026.
-- Na diagnózu (označené ako veterinárna diéta): Animonda Intestinal a Renal, Exclusion Intestinal,
-- Forza 10 Colon Phase 1 a 2, N&D Quinoa Mini Urinary, Rinti Intestinal, Rocco Diet Care Gastro, Vet Life Neutered.
update public.products p set veterinarna_dieta = true
from public.brands b
where b.id = p.brand_id
  and (b.name, p.name) in (
    ('Animonda', 'animonda Integra Protect Adult Intestinal'),
    ('Animonda', 'animonda Integra Protect Niere (Obličky) Renal'),
    ('Exclusion', 'Exclusion Diet Intestinal Medium/Large Adult s bravčovým mäsom a ryžou'),
    ('Forza 10', 'Forza 10 Active Line - Mini/Toy Intestinal Colon Phase 1'),
    ('Forza 10', 'Forza 10 Active Line Intestinal Colon Phase 1'),
    ('Forza 10', 'Forza 10 Active Line Intestinal Colon Phase 2'),
    ('Forza 10', 'Forza 10 Intestinal Colon Phase 1 jahňacie'),
    ('N&D', 'Farmina N&D dog QUINOA (GF) adult mini urinary , duck & cranberry'),
    ('Rinti', 'RINTI Canine Intestinal s kačacím'),
    ('Rocco', 'Rocco Diet Care Gastro Intestinal Chicken'),
    ('Vet Life', 'VET LIFE DOG NEUTERED 1- GRN')
  );

-- Schesir Monoprotein Urinary je krmivo pre mačky: skryť z porovnávača psích granúl.
update public.products p set is_active = false
from public.brands b
where b.id = p.brand_id
  and b.name = 'Schesir' and p.name = 'Schesir Monoprotein Urinary so šunkou';

-- Kontrola: na_diagnozu = 11, vet_spolu = 208, macka_skryta = 1
select
  (select count(*) from public.products p join public.brands b on b.id = p.brand_id
     where p.veterinarna_dieta and b.name in ('Animonda','Exclusion','Forza 10','N&D','Rinti','Rocco','Vet Life')
       and p.name in ('animonda Integra Protect Adult Intestinal','animonda Integra Protect Niere (Obličky) Renal',
         'Exclusion Diet Intestinal Medium/Large Adult s bravčovým mäsom a ryžou','Forza 10 Active Line - Mini/Toy Intestinal Colon Phase 1',
         'Forza 10 Active Line Intestinal Colon Phase 1','Forza 10 Active Line Intestinal Colon Phase 2','Forza 10 Intestinal Colon Phase 1 jahňacie',
         'Farmina N&D dog QUINOA (GF) adult mini urinary , duck & cranberry','RINTI Canine Intestinal s kačacím',
         'Rocco Diet Care Gastro Intestinal Chicken','VET LIFE DOG NEUTERED 1- GRN')) as na_diagnozu,
  (select count(*) from public.products where veterinarna_dieta) as vet_spolu,
  (select count(*) from public.products p join public.brands b on b.id = p.brand_id
     where b.name = 'Schesir' and p.name = 'Schesir Monoprotein Urinary so šunkou' and not p.is_active) as macka_skryta;
