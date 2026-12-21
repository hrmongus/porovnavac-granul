# Metodika hodnotenia zloženia granúl – verzia 2.1

Platí od 7. 12. 2026, posledná úprava 16. 12. 2026. Porovnávač prevádzkuje Granula (Spark Link, s. r. o.). Hodnotí **iba to, čo je napísané v zložení na obale** – nie značku, cenu ani tvrdenia výrobcu na webe.
Rovnaké pravidlá platia pre všetky krmivá vrátane Granuly.

## 1. Hodnotenie jednej zložky (0&nbsp;až&nbsp;100)

| Farba | Skóre | Význam |
|---|---|---|
| <span class="sw sw-zelena" aria-hidden="true"></span>zelená | 90–100 | Kvalitná surovina so známym pôvodom |
| <span class="sw sw-zlta" aria-hidden="true"></span>žltá | 70–89 | Dobrá surovina s výhradou |
| <span class="sw sw-oranzova" aria-hidden="true"></span>oranžová | 50–69 | Slabšia surovina alebo chýba pôvod |
| <span class="sw sw-cervena" aria-hidden="true"></span>červená | 0–49 | Neuvedený pôvod, umelá prísada alebo spracovaná náhrada mäsa (múčka, strukoviny) |
| <span class="sw sw-seda" aria-hidden="true"></span>šedá | – | Zložku zatiaľ nepoznáme; nehodnotí sa a doplníme ju |

Pri každom pravidle uvádzame dôvod, a kde sa opiera o výskum alebo úradný zdroj, aj zdroj. Pravidlá sú rovnaké pre všetky krmivá vrátane našich.

**Farba hodnotí len kvalitu a pôvod suroviny** (z akého zvieraťa, rastliny či druhu hmyzu pochádza). Množstvo sa započíta až v celkovom skóre krmiva (kapitola 2).

Hlavné princípy:
- **Pôvod musí byť uvedený.** „Hovädzí tuk“ je lepší ako „živočíšny tuk“, „lososový olej“ lepší ako „oleje a tuky“. Pri živočíšnych zložkách chýbajúci pôvod znižuje hodnotenie viac ako pri rastlinných.
- **Mäso a vnútornosti:** pomenované mäso (čerstvé aj sušené) 100, pomenované vnútornosti 97.
- **Kuracie o stupeň nižšie** – mäso a vnútornosti 78, kurací tuk a vývar 58. Dôvod: kuracie väčšinou pochádza z intenzívneho chovu. Alergiu tu nezohľadňujeme, lebo kuracie nie je najčastejší alergén (v prehľade Mueller a kol. 2016 ho malo 15 % psov s potvrdenou potravinovou alergiou, hovädzie 34 %); alergén psa sa kontroluje v skóre pre konkrétneho psa (kapitola 3). Hydina bez uvedenia druhu je ešte o kúsok nižšie (mäso 70, tuk 50).
- **Mäsová múčka 30** (bez druhu zvieraťa 25, kuracia 25). Sú to pomleté vedľajšie produkty z bitúnkov; z obalu sa nedá zistiť, z ktorých častí zvieraťa sú, a bielkoviny sú horšie stráviteľné ako z mäsa: stráviteľnosť aminokyselín bola pri múčkach asi 79–85 %, pri surových živočíšnych surovinách asi 90–96 % (Cramer a kol. 2007; podobne Johnson a kol. 1998).
- **Sušené bielkoviny / proteín zo zvierat 30** (napr. „sušené hydinové bielkoviny“, „morčací proteín“) – hodnotia sa **rovnako ako múčka**. Podľa katalógu krmív EÚ (nariadenie 68/2013, položka 9.4.1 „spracované živočíšne bielkoviny“) ide o rovnakú kategóriu suroviny – zahriatu, vysušenú a pomletú. Výrobcovia ju sami označujú za ekvivalent múčky (Royal Canin: „dehydrated poultry protein = chicken meal“).
- **Hydrolyzované bielkoviny 30** (bez druhu zvieraťa 20) – vysoko spracované, vyrábajú sa z vedľajších živočíšnych produktov (položka 9.6.1) a používajú sa najmä na chuť.
- **Hmyz** – s uvedeným druhom (napr. larvy čiernej vojakovej muchy) 100, bez uvedenia druhu 58.
- **Strukoviny a rastlinné bielkoviny 30** – hrach, šošovica, cícer, fazuľa, sója, múka zo strukovín, hrachový, zemiakový či ryžový proteín. Lacný zdroj rastlinnej bielkoviny, ktorý často nahrádza časť mäsa; bez uvedenia zdroja 25. Hodnotenie stojí na tom, že nahrádzajú mäso, nie na vplyve na zdravie: americký úrad FDA skúmal súvislosť krmív so strukovinami s ochorením srdca (DCM), príčinnú súvislosť však nepreukázal.
- **Tuky a oleje** – pomenované živočíšne tuky a rybie oleje 92 (okrem kuracieho), ľan a konope 92, ostatné rastlinné oleje (repkový, olivový, kokosový…) 78, slnečnicový olej 58, „rastlinné oleje“ bez druhu 40. Dôvod poradia je pomer mastných kyselín: ľan a konope majú veľa omega-3, slnečnicový olej takmer žiadne (asi 63 g omega-6 a 0,1 g omega-3 na 100 g).
- **Ryža 92** (biela aj hnedá) – zdroj sacharidov, ktorý hodnotíme vyššie ako ostatné obilniny. Dôvod: patrí medzi najmenej častých pôvodcov potravinovej alergie u psov (2 % psov s potvrdenou alergiou, Mueller a kol. 2016), pšenica 13 %. Ostatné obilniny ostávajú žlté až oranžové, pšenica a kukurica oranžové.
- **Kvalitné doplnkové suroviny 92** – batáty, vláknina (repná dužina, psyllium, karob), íly a humínové látky, konkrétne minerály, bylinky, yucca, riasy, kvasnice, lecitín, vývary z pomenovaného zvieraťa.
- **Prírodné arómy 30** – nie je uvedené, z čoho sú.
- **Nešpecifikované zdroje** („živočíšne vedľajšie produkty“, „oleje a tuky“, „obilniny“) a **umelé prísady** (farbivá, BHA/BHT, cukor) sú červené (0–49).

Kompletný zoznam typov zložiek je v tabuľke `ingredients` (a v `supabase/data/zlozky_hodnotenie_v1.csv`).

**Stopové množstvo.** Zložka uvedená pod 0,5 %, alebo bez percenta až za prvým minerálom či vitamínom, je v krmive len v stopovom množstve. Ak je dobrá, do skóre sa nezapočíta (pri zložke sa zobrazí „stopové množstvo – na skóre nemá vplyv“). Červená zložka sa započíta vždy, aj v malom množstve.

## 2. Skóre produktu (0&nbsp;až&nbsp;100) – štyri ukazovatele

| Ukazovateľ | Váha | Čo meria |
|---|---|---|
| **Kvalita surovín** | 55 % | Vážený priemer skóre započítaných zložiek podľa poradia na etikete (čím vyššie, tým viac váži): 1. zložka 30 %, 2. 20 %, 3. 15 %, 4. 10 %, 5. 8 %, zvyšných 17 % rovnomerne. Dobré zložky v stopovom množstve sa nezapočítajú. |
| **Mäso v hotových granulách** | 20 % | Odhad z deklarovaných percent a formy: čerstvé mäso má ~75 % vody (do sušiny sa ráta 25 %), sušené a ostatné suroviny ~10 %. Ráta sa len pomenované mäso a vnútornosti – nie múčka, sušené ani hydrolyzované bielkoviny. 50 % mäsa a viac = 100 bodov; 25 % = 50 bodov. Ak výrobca percentá neuvádza = 30 bodov. |
| **Spracovanosť** | 10 % | Váhový podiel vysoko spracovaných surovín (múčky, sušené a hydrolyzované bielkoviny, rastlinné proteíny a frakcie, lepok, škroby, celulóza, nešpecifikované vedľajšie produkty, cukor, glycerín). 0 % = 100 bodov, každé percento −2 body, 50 % a viac = 0. |
| **Transparentnosť** | 15 % | Pri všetkých započítaných zložkách: podiel zložiek s uvedeným pôvodom (50 %) a podiel zložiek s uvedeným percentom (50 %). Tuky a oleje sa pri kontrole percent nerátajú – výrobcovia ich dávkujú podľa šarže tak, aby sedel celkový obsah tuku, takže pevné percento nemôžu uviesť. |

**Zrážka:** každá červená zložka mimo prvých piatich −3 body (spolu najviac −15).

**Stropy** (platia po výpočte):
- červená zložka medzi prvými piatimi → najviac **49**,
- umelé farbivo, syntetický konzervant alebo cukor kdekoľvek → najviac **69**.

**Čo sa nehodnotí:**
- **Sacharidy.** Odhad z analytických zložiek (100 − bielkoviny − tuk − popol − vláknina − vlhkosť) sa len zobrazí. Potreba sacharidov sa líši podľa psa (aktivita, vek, hmotnosť, zdravie) a odborná zhoda na jednom ideálnom množstve neexistuje.
- **Doplnkové látky** (vitamíny, minerály, stopové prvky) – sú zobrazené a vysvetlené.
- **Šedé (neznáme) zložky.**

| Skóre | Pásmo |
|---|---|
| 90–100 | Vysoké skóre zloženia |
| 70–89 | Dobré skóre zloženia |
| 50–69 | Stredné skóre zloženia |
| 0–49 | Nízke skóre zloženia |

Pásmo opisuje výsledok podľa tejto metodiky, nie kvalitu značky. Pri výsledku vždy uvádzame aj fakty zo zloženia, na ktorých skóre stojí.

## 3. Ako sa krmivo hodí pre konkrétneho psa (0&nbsp;až&nbsp;100)

Samostatné skóre podľa odpovedí o psovi. Začína sa na 100 a odpočítava sa za nesúlad: alergén psa v zložení (strop 20), krmivo pre inú životnú fázu (−15 až −30) alebo veľkosť (−10), vysoký tuk pri pankrease (−30/−40) alebo nadváhe (−20), málo bielkovín či tuku pre športového psa (−10/−15), veľa tuku pri malom pohybe (−10), viac druhov mäsa (2 druhy −5, 3 a viac −15; tuky sa nerátajú) alebo pšenica/kukurica/sója v prvých piatich zložkách (−10) pri citlivom trávení alebo zameraní „nesedí mu každé mäso“ (samotná alergia sa sem nepočíta – pri nej sa kontroluje len alergén v zložení), chýbajúca kĺbová výživa pri veľkých plemenách a senioroch (−5).
85–100 hodí sa výborne, 65–84 s výhradami, 40–64 skôr nie, 0–39 nehodí sa. Rovnaké pravidlá platia aj pre receptúry Granula. Odporúčame len receptúru Granula, ktorá sa psovi hodí na 100 %; ak taká nie je, ponúkame iba odkaz na konfigurátor. Nie je to veterinárna rada.

## 4. Zdroj zloženia

Pri krmivách zo zoznamu uvádzame dátum a zdroj zloženia. Výrobca, ktorému zloženie nesedí s aktuálnym obalom, nám môže poslať správne cez formulár „Oprava zloženia“; po overení ho opravíme a skóre sa prepočíta.

## 5. Verzia

Aktuálna verzia **2.1** platí od 7. 12. 2026, posledná úprava 16. 12. 2026. Každá analýza ukladá, podľa ktorej verzie bola vypočítaná.

## Zdroje

- Nariadenie Komisie (EÚ) č. 68/2013 o katalógu kŕmnych surovín, časť C, kapitola 9 (9.4.1, 9.6.1).
- Royal Canin: Understanding by-products in cat and dog food (royalcanin.com).
- Cramer K. R. a kol.: Protein quality of various raw and rendered by-product meals commonly incorporated into companion animal diets. Journal of Animal Science 85(12), 2007, s. 3285–3293.
- Johnson M. L. a kol., Journal of Animal Science, 1998.
- Mueller R. S., Olivry T., Prélaud P.: Critically appraised topic on adverse food reactions of companion animals (2): common food allergen sources in dogs and cats. BMC Veterinary Research 12:9, 2016.
- U.S. FDA: Questions & Answers: FDA's Work on Potential Causes of Non-Hereditary DCM in Dogs (stav k 19. 8. 2024).
- Zloženie olejov: McCance and Widdowson's Composition of Foods (Finglas a kol. 2015), podľa prehľadu ADAS a British Nutrition Foundation, 2019.
- FEDIAF: Code of Good Labelling Practice for Pet Food, 2019.
