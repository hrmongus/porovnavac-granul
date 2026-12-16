# História zmien metodiky (interné, nezobrazuje sa na webe)

Verejne sa ukazuje len aktuálna verzia a dátum platnosti (právny rozbor 16. 12. 2026, bod 5).

Každá zmena = nová verzia v tabuľke `methodology_versions` s popisom, čo sa zmenilo.
Každá analýza ukladá, podľa ktorej verzie bola vypočítaná.

- **2.1 (7. 12. 2026)** – farba hodnotí len kvalitu a pôvod, množstvo sa ráta v celkovom skóre; stopové množstvo dobrých zložiek sa nezapočíta; zrážka za červené zložky mimo prvých piatich; transparentnosť pri všetkých zložkách; múčky, sušené a hydrolyzované bielkoviny 30; kuracie o stupeň nižšie; hmyz bez druhu 58; strukoviny a rastlinné proteíny 30; prírodné arómy 30; slnečnicový a repkový olej 58, ľan a konope 92, ostatné rastlinné oleje 78; pomenované živočíšne tuky, vývary, ryža, batáty, vláknina, íly, minerály, bylinky, yucca, riasy, kvasnice a lecitín 92. Opravy rozpoznávania (karob nie je pečivo, kamilka nie je mliečny výrobok, meď nie je cukor, jelení loj) a doplnené chýbajúce čiarky v zložení 93 krmív.
- **2.0, úprava 1. 12. 2026** – pri kontrole percent prvých troch zložiek sa nerátajú tuky a oleje.
- **2.0 (26. 11. 2026)** – štyri ukazovatele namiesto jedného; sušené bielkoviny = múčka; hydrolyzáty, rastlinné proteíny a strukoviny nižšie; pomenované rastlinné oleje 70.
- **1.0** – hodnotenie zložiek a vážený priemer podľa poradia.

- **2.1, úprava textu 16. 12. 2026** – pásma skóre bez hodnotiacich prívlastkov, odstránené porovnanie s trhom, zdroj a dátum zloženia, oprava pre výrobcov, zdroje k sporným pravidlám. Výpočet skóre sa nemenil.
- **2.1, úprava 16. 12. 2026** – repkový olej presunutý zo skupiny 58 (slnečnicový) do ostatných rastlinných olejov 78 (pomer omega-6 : omega-3 asi 2 : 1, slnečnicový asi 630 : 1). Číslo verzie sa nemenilo, lebo na verziu 2.2 by bolo treba nový riadok v DB pred nasadením kódu (cudzí kľúč v analyses). V DB treba spustiť supabase/data/oleje_repkovy_2026-12-16.sql.
