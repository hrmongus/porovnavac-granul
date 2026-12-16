-- Veterinárne diéty: nehodnotia sa skóre ani vhodnosťou, zložky sa ukazujú bez farieb.
alter table public.products add column if not exists veterinarna_dieta boolean not null default false;
comment on column public.products.veterinarna_dieta is 'Veterinárna diéta: nehodnotí sa skóre ani vhodnosťou, zložky bez farieb.';

-- Jednoznačné veterinárne diéty podľa názvu produktu a značky.
-- Sporné položky (fyziologické rady predávané cez veterinárov, „intestinal“ a „urinary“ bežných značiek) sa označujú ručne.
update public.products p set veterinarna_dieta = true
from public.brands b
where b.id = p.brand_id
  and ((b.name || ' ' || p.name) ~* '(prescription diet|veterinary|veterin[aá]rn|vet ?life|vet ?solution|trovet|vet di[eéäa]t|\mvd\M|\mvhn\M|vet care|\mvet\M|neurocare)'
       or b.name in ('Virbac', 'Specific', 'Trovet', 'Vet Life', 'Pro Plan Veterinary Diets'))
  and (b.name || ' ' || p.name) !~* '(virbac veterinary hpm (adult|baby|junior|senior)|vet life dog neutered|yoggies vet|mature consult|sterilised)';
