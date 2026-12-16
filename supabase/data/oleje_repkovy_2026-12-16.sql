-- Metodika 2.1, úprava 16. 12. 2026: repkový olej z „lacných“ olejov (58) medzi ostatné rastlinné oleje (78).
-- Spustiť ručne v Supabase SQL editore (dátový súbor, nie migrácia). Opakované spustenie nič nepokazí.
update public.ingredients set
  name_sk = 'Slnečnicový a podobné oleje',
  what_it_is = 'Lacné rastlinné oleje s veľkou prevahou omega-6 a takmer bez omega-3 mastných kyselín (slnečnicový, kukuričný, svetlicový). Pre psa výrazne menej hodnotné ako živočíšne tuky alebo ľanový a konopný olej.'
where slug = 'rastlinne-oleje-lacne';

update public.ingredients set
  name_sk = 'Ostatné rastlinné oleje a semená (repkový, olivový, kokosový…)',
  what_it_is = 'Konkrétne pomenovaný rastlinný olej alebo semeno – zdroj energie a mastných kyselín. Hodnotnejší ako slnečnicový, menej ako ľan a konope.'
where slug = 'rastlinne-oleje-semena';

update public.ingredient_aliases
set ingredient_id = (select id from public.ingredients where slug = 'rastlinne-oleje-semena')
where ingredient_id = (select id from public.ingredients where slug = 'rastlinne-oleje-lacne')
  and alias in ('repkový olej', 'za studena lisovaný repkový olej', 'repkový olej lisovaný za studena', 'řepkový olej lisovaný za studena');

-- Kontrola: má vrátiť 4 riadky s rastlinne-oleje-semena
select a.alias, i.slug, i.score from public.ingredient_aliases a join public.ingredients i on i.id = a.ingredient_id
where a.alias like '%epkový olej%';
