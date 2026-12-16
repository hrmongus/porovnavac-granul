// VYGENEROVANÉ zo reference/ingredients_rules.py skriptom scripts/gen_rules_data.py – needitovať ručne.
export interface RawRule { rx: string; key: string; name: string; category: string; classification: string; score: number; explanation: string; sensitivity: string | null }
export interface RulesData { D: RawRule[]; EXTRA: RawRule[]; PRE: RawRule[]; ANIMALS: { rx: string; name: string; allergen: string | null }[]; FISH_GENERIC: string; POULTRY_GENERIC: string; MEAT_GENERIC: string; JUNK: string; MILK: string; MUSSEL: string; BONES: string; MEAT_SCORES: Record<string, number>; FAT_FISH: Record<string, number>; ANIMAL_SCORES: Record<string, Record<string, number>>; ANIMAL_NOTES: Record<string, string>; INSECT_SPECIES: string; POULTRY_SCORES: Record<string, number>; FISH_SCORES: Record<string, number>; ANIMAL_FORMS: Record<string, string[]>; INSECT_EXPL: Record<string, string>; INSECT_FORMS: Record<string, string>; NOUN_FORMS: Record<string, string>; ADJ_FORMS: Record<string, string>; MEAT_EXPL: Record<string, string>; FISH_OIL_EXPL: string; GENERIC_FORMS: Record<string, string[]>; GEN_FORMS: Record<string, string> }
export const RULES: RulesData = {
 "D": [
  {
   "rx": "^(?!.*(rastlin|\\bbez\\b))(?=.*(^(?!.*hydrol).*zivocisn\\w* (bielkovin|protein)|protein\\w* zivocisn|produkty zivocisn|zivocisne produkty|vyrob\\w* zivocisn|vedlajsie zivocisne|fermentovane bielkoviny|vedlajsie vyrobky zivocisn|masokostna drt|kostna drt|vedlajsie produkty|vedlajsich produkt|vedlejsi produkt|by-product|by product|derivat|odvodene|odvozene))",
   "key": "zivocisne-vedlajsie-produkty",
   "name": "Živočíšne vedľajšie produkty / deriváty",
   "category": "zivocisny_vedlajsi_produkt",
   "classification": "nespecifikovana",
   "score": 15,
   "explanation": "Súhrnné označenie pre časti zvierat, ktoré nie sú svalovinou (môžu to byť vnútornosti, ale aj menej hodnotné časti). Etiketa neuvádza, z akého zvieraťa ani z akých častí – nedá sa overiť, čo pes naozaj je.",
   "sensitivity": null
  },
  {
   "rx": "^masa?( a| &)? ?zivocis|^maso a|^masove? mucky|^mas[ao]vá? mucka|^masova mucka|^zivocisne bielkoviny$|^zivocisna bielkovina|^zivocisne proteiny|^zivocisne mucky|^mucka zo zivocis",
   "key": "maso-nespecifikovane",
   "name": "Mäso / mäsová múčka bez uvedenia zvieraťa",
   "category": "zivocisny_vedlajsi_produkt",
   "classification": "nespecifikovana",
   "score": 20,
   "explanation": "Mäso alebo múčka bez uvedenia, z akého zvieraťa pochádza. Pri alergii sa nedá overiť a nie je jasná ani kvalita surovín.",
   "sensitivity": null
  },
  {
   "rx": "^hydroli[sz](?!.*skrob)|^hydrolyzovan\\w* bilkovin|^hydrolyzat\\d*$|^hydrolyzovan\\w* jaro$|digest|z peria|perov\\w* muck|hydrolyzovane proteiny|hydrolyzovan\\w* zdroj|hydrolys\\w* animal protein|traviace zvysky|^hydrolyzovan[aá] bielkovin|^hydrolyzovane bielkoviny|^hydrolyzovany protein|^zdroje bielkovin|^lahko stravitelne bielkoviny|hydrolyz.*zivocis|zivocis.*hydrolyz|^hydrolyzovane bielkoviny$|^bielkovinovy hydrolyzat|^proteinovy hydrolyzat|^hydrolyzat bielkovin",
   "key": "hydrolyzat-nespecifikovany",
   "name": "Hydrolyzované bielkoviny (bez uvedenia zdroja)",
   "category": "zivocisny_vedlajsi_produkt",
   "classification": "nespecifikovana",
   "score": 20,
   "explanation": "Bielkoviny rozložené na menšie časti – zlepšujú chuť a sú ľahšie stráviteľné. Nie je však uvedené, z čoho pochádzajú, takže sa nedá overiť pôvod ani vhodnosť pri alergii.",
   "sensitivity": null
  },
  {
   "rx": "cisten\\w* zivocisn\\w* tuk|^animal fats?$|^zivocisn[ey] tuky?$|^zivocisne tuky|^tuky? zivocis|^zivocisny tuk",
   "key": "zivocisny-tuk-nespecifikovany",
   "name": "Živočíšny tuk (bez uvedenia zvieraťa)",
   "category": "tuk_olej",
   "classification": "nespecifikovana",
   "score": 30,
   "explanation": "Tuk zo zvierat bez uvedenia druhu. Dodáva energiu a chuť, ale nevieme, odkiaľ pochádza.",
   "sensitivity": null
  },
  {
   "rx": "^oleje? a tuky|^tuky a oleje|^oleje$|^tuky$",
   "key": "oleje-a-tuky",
   "name": "Oleje a tuky (bez uvedenia zdroja)",
   "category": "tuk_olej",
   "classification": "nespecifikovana",
   "score": 20,
   "explanation": "Zmes tukov a olejov bez uvedenia, či sú živočíšne alebo rastlinné a z čoho. Výrobca tak môže meniť suroviny bez zmeny etikety.",
   "sensitivity": null
  },
  {
   "rx": "^ryby a vedlajsie|^ryby a produkty|^ryby a derivat|^rybie vedlajsie",
   "key": "ryby-vedlajsie-produkty",
   "name": "Ryby a vedľajšie produkty z rýb",
   "category": "zivocisny_vedlajsi_produkt",
   "classification": "nespecifikovana",
   "score": 25,
   "explanation": "Ryby a ich zvyšky bez uvedenia druhu. Nevieme, aké ryby ani aké časti obsahuje.",
   "sensitivity": null
  },
  {
   "rx": "^(?!.*svatojansk)(?=.*(rezance|tycinka zo susien|susienk|pekarensk|pecivo|chlieb))",
   "key": "pekarenske-vyrobky",
   "name": "Pekárenské výrobky",
   "category": "ine",
   "classification": "nespecifikovana",
   "score": 15,
   "explanation": "Zvyšky pečiva a pekárenských výrobkov. Lacný zdroj škrobu bez výživovej pridanej hodnoty pre psa.",
   "sensitivity": null
  },
  {
   "rx": "vedlajsie rastlin|vedlajs.*rastlin|produkty zo spracovania rastlin|specificke zlozky|rastlinne vedlajs|rastlinneho povodu|zeleninove vedlajs|^derivaty rastl|^vedlajsie produkty rastl",
   "key": "rastlinne-vedlajsie-produkty",
   "name": "Vedľajšie produkty rastlinného pôvodu",
   "category": "ine",
   "classification": "nespecifikovana",
   "score": 15,
   "explanation": "Zvyšky zo spracovania rastlín bez bližšieho určenia. Nevieme, čo presne obsahuje.",
   "sensitivity": null
  },
  {
   "rx": "farbiv|farbiaci|barvivo|colorant|e1[0-9]{2}\\b|tartrazin|oxid titanic",
   "key": "farbiva",
   "name": "Farbivá",
   "category": "prisada",
   "classification": "spracovana",
   "score": 5,
   "explanation": "Farbivo pridané kvôli vzhľadu granúl. Pre psa nemá žiadnu funkciu – je tam pre oko človeka.",
   "sensitivity": null
  },
  {
   "rx": "^konzervant|^konzervacne latky|\\bbha\\b|\\bbht\\b|etoxych|ethoxyqu|propylgal|propylenglyk|propylene glyc|\\be32[01]\\b|\\be324\\b|sorban draseln|benzoan",
   "key": "syntet-konzervanty",
   "name": "Syntetické konzervanty / antioxidanty",
   "category": "prisada",
   "classification": "spracovana",
   "score": 5,
   "explanation": "Syntetická konzervačná látka. V kvalitných krmivách sa namiesto nej používajú prírodné antioxidanty (napr. tokoferoly, rozmarín).",
   "sensitivity": null
  },
  {
   "rx": "glukoz(a|y|ou)\\b|cukor|cukry|sacharoz|glukozov[yý] sirup|karamel|melasa|melas|med\\b|dextroz|(?<!oligo)fruktoz(?!o)",
   "key": "cukor",
   "name": "Cukor / sladidlá",
   "category": "prisada",
   "classification": "spracovana",
   "score": 10,
   "explanation": "Pridaný cukor alebo sladidlo – zlepšuje chuť, ale pes ho vo výžive nepotrebuje a prispieva k nadváhe a zubnému kameňu.",
   "sensitivity": null
  },
  {
   "rx": "^ochucov|^arom|^aromat|^chutov|^flavou?r|zvyraznovac chut|glutaman",
   "key": "aromy",
   "name": "Arómy (bez uvedenia zdroja)",
   "category": "prisada",
   "classification": "nespecifikovana",
   "score": 20,
   "explanation": "Látky na zlepšenie chuti a vône. Ak nie je uvedené, z čoho sú, nevieme posúdiť ich pôvod.",
   "sensitivity": null
  },
  {
   "rx": "prirodn\\w* (rastlinn\\w* )?arom|rostlinne aroma|hypoalergenna aroma|prirodn[ae] arom|prirodne aromat|natural flavou?r|^digest|pecenovy digest",
   "key": "prirodne-aromy",
   "name": "Prírodné arómy / digest",
   "category": "prisada",
   "classification": "spracovana",
   "score": 30,
   "explanation": "Chuťové látky bez uvedenia, z čoho sú (často z hydrolyzovaných živočíšnych tkanív). Nevieme, čo pes naozaj je.",
   "sensitivity": null
  },
  {
   "rx": "kukuric.*(lepok|glut|bielkovin|protein)|corn gluten|maize gluten",
   "key": "kukuricny-lepok",
   "name": "Kukuričný lepok / kukuričná bielkovina",
   "category": "obilnina",
   "classification": "spracovana",
   "score": 35,
   "explanation": "Bielkovinová frakcia z kukurice, zvyšok po výrobe škrobu. Lacne zvyšuje číslo „bielkoviny“ na etikete, ale rastlinná bielkovina je pre psa menej hodnotná ako živočíšna.",
   "sensitivity": "obilniny"
  },
  {
   "rx": "psenic.*(lepok|glut|bielkovin|protein)|wheat gluten",
   "key": "psenicny-lepok",
   "name": "Pšeničný lepok",
   "category": "obilnina",
   "classification": "spracovana",
   "score": 35,
   "explanation": "Bielkovina z pšenice. Lacne zvyšuje obsah bielkovín na etikete; pre psy citlivé na lepok nevhodná.",
   "sensitivity": "obilniny"
  },
  {
   "rx": "^obilnin|^obilie|^cereal|^zmes obilnin",
   "key": "obilniny-nespecifikovane",
   "name": "Obilniny (bez uvedenia druhu)",
   "category": "obilnina",
   "classification": "nespecifikovana",
   "score": 30,
   "explanation": "Obilniny bez uvedenia, o ktoré ide. Výrobca môže ich zloženie meniť podľa ceny suroviny.",
   "sensitivity": "obilniny"
  },
  {
   "rx": "kukur|corn|maize",
   "key": "kukurica",
   "name": "Kukurica",
   "category": "obilnina",
   "classification": "pomenovana",
   "score": 55,
   "explanation": "Obilnina, lacný zdroj energie (škrobu) a pojivo granúl. Nutrične slabšia ako mäso; ak je vysoko v zložení, granula je postavená skôr na obilí ako na mäse.",
   "sensitivity": "obilniny"
  },
  {
   "rx": "psenic|wheat|psenice",
   "key": "psenica",
   "name": "Pšenica",
   "category": "obilnina",
   "classification": "pomenovana",
   "score": 50,
   "explanation": "Obilnina, lacný zdroj energie a pojivo. Obsahuje lepok – niektoré psy na ňu reagujú citlivo (trávenie, koža).",
   "sensitivity": "obilniny"
  },
  {
   "rx": "^(?!.*olej)(?=.*(soj|soya|soy\\b|soybean))",
   "key": "soja",
   "name": "Sója / sójová múka",
   "category": "strukovina",
   "classification": "pomenovana",
   "score": 30,
   "explanation": "Lacný rastlinný zdroj bielkovín. Zvyšuje číslo bielkovín na etikete, je častým alergénom a môže spôsobovať plynatosť.",
   "sensitivity": "strukoviny"
  },
  {
   "rx": "(ryz|rice|zemiak|brambor|potato|okreh|lemna|duckweed|slnecnic|sunflower|fava|lupin|konop|hemp)\\w*\\s+(protein|bielkovin)|(protein|bielkovin)\\w*\\s+(z|zo)\\s+(ryz|zemiak|okreh|lemn|slnecnic|konop)",
   "key": "rastlinne-proteiny",
   "name": "Rastlinný proteín (ryžový, zemiakový, z okrehku…)",
   "category": "ine",
   "classification": "spracovana",
   "score": 30,
   "explanation": "Bielkovina oddelená z rastliny. Lacne zvyšuje obsah bielkovín na etikete, takže krmivo vyzerá „mäsitejšie“, než je.",
   "sensitivity": null
  },
  {
   "rx": "(ryz|ovsen|psenic|kukuric).*otrub",
   "key": "otruby",
   "name": "Otruby",
   "category": "vlaknina",
   "classification": "pomenovana",
   "score": 65,
   "explanation": "Obalové časti zŕn – zdroj vlákniny. Výživovo málo hodnotné.",
   "sensitivity": "obilniny"
  },
  {
   "rx": "hneda ryz|celozrnn[aá] ryz|natural rice|brown rice|ryza natural",
   "key": "hneda-ryza",
   "name": "Hnedá / celozrnná ryža",
   "category": "obilnina",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Celozrnná ryža – zdroj energie a vlákniny, dobre stráviteľná.",
   "sensitivity": "obilniny"
  },
  {
   "rx": "ryz|rice|rys\\b|ryze",
   "key": "ryza",
   "name": "Ryža",
   "category": "obilnina",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Ľahko stráviteľný zdroj energie (sacharidov), vhodný aj pre citlivé trávenie.",
   "sensitivity": "obilniny"
  },
  {
   "rx": "ovos|oves|ovsen|oat",
   "key": "ovos",
   "name": "Ovos / ovsené vločky",
   "category": "obilnina",
   "classification": "pomenovana",
   "score": 78,
   "explanation": "Obilnina s vlákninou a beta-glukánmi, šetrná k tráveniu.",
   "sensitivity": "obilniny"
  },
  {
   "rx": "sladov|\\bslad\\b|malt|jacm|jecm|barley",
   "key": "jacmen",
   "name": "Jačmeň",
   "category": "obilnina",
   "classification": "pomenovana",
   "score": 72,
   "explanation": "Obilnina, zdroj energie a vlákniny. Obsahuje lepok.",
   "sensitivity": "obilniny"
  },
  {
   "rx": "sorgo|laskavec|amarant|celozrnn|cele zrna|quino|spald|spelt|proso|millet|jahl|cirok|sorghum|pohan|buckwheat|quinoa|kinoa|amarant|tritikal|raz\\b|rasz|zito|rye",
   "key": "ine-obilniny",
   "name": "Proso / cirok / špalda / pohánka / quinoa",
   "category": "obilnina",
   "classification": "pomenovana",
   "score": 75,
   "explanation": "Menej bežná obilnina alebo pseudoobilnina – zdroj energie a vlákniny.",
   "sensitivity": "obilniny"
  },
  {
   "rx": "(hrach|hras|pea|sosovic|cocka|lentil|cicer|cizrn|chickpea|fazul|fazol|bean|lupin)\\w*\\s*(muk|mouk|flour|meal)",
   "key": "strukoviny-muka",
   "name": "Múka zo strukovín (hrachová, šošovicová…)",
   "category": "strukovina",
   "classification": "spracovana",
   "score": 30,
   "explanation": "Pomletá strukovina. Zvyšuje obsah rastlinných bielkovín a škrobu; v krmivách bez obilnín často nahrádza časť mäsa.",
   "sensitivity": "strukoviny"
  },
  {
   "rx": "hrach.*(protein|bielkov|skrob|vlakn|muck|fiber|starch)|hras.*(protein|bielkov|skrob|vlakn|muck)|pea (protein|starch|fib)",
   "key": "hrachove-frakcie",
   "name": "Hrachová bielkovina / škrob / vláknina",
   "category": "strukovina",
   "classification": "spracovana",
   "score": 30,
   "explanation": "Časť hrachu oddelená pri spracovaní. Hrachová bielkovina lacne zvyšuje obsah bielkovín na etikete, škrob slúži ako pojivo. Ak je ich v zložení viac, môžu „rozdeliť“ hrach, aby nebol na prvom mieste.",
   "sensitivity": "strukoviny"
  },
  {
   "rx": "hrach|hras|pea\\b|peas\\b",
   "key": "hrach",
   "name": "Hrach / hrášok",
   "category": "strukovina",
   "classification": "pomenovana",
   "score": 30,
   "explanation": "Strukovina – lacný zdroj rastlinnej bielkoviny a škrobu. Bežná náhrada obilia aj časti mäsa v krmivách „bez obilnín“; rastlinná bielkovina je pre psa menej hodnotná ako živočíšna.",
   "sensitivity": "strukoviny"
  },
  {
   "rx": "^boby|^strukoviny|sosovk|sosovic|cocka|lentil|cicer|cizrn|chickpea|fazul|fazol|bean|bob\\b|lupin|vlcí bob",
   "key": "ine-strukoviny",
   "name": "Šošovica / cícer / fazuľa",
   "category": "strukovina",
   "classification": "pomenovana",
   "score": 30,
   "explanation": "Strukovina – lacný zdroj rastlinnej bielkoviny a škrobu, často náhrada časti mäsa. Rastlinná bielkovina je pre psa menej hodnotná ako živočíšna.",
   "sensitivity": "strukoviny"
  },
  {
   "rx": "sladk\\w* zemiak|sladke zemiank|batat|sweet potato|kukurydz",
   "key": "batat",
   "name": "Batáty (sladké zemiaky)",
   "category": "zelenina_ovocie",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Kvalitný zdroj sacharidov a vlákniny s pomalším uvoľňovaním cukrov, dobre stráviteľný.",
   "sensitivity": null
  },
  {
   "rx": "dextrin|skrob|starch|tapiok|tapioc|maniok|cassava",
   "key": "skrob",
   "name": "Škrob (zemiakový, tapiokový…)",
   "category": "ine",
   "classification": "spracovana",
   "score": 55,
   "explanation": "Čistý škrob – pojivo, ktoré drží granulu pokope, a lacný zdroj energie. Výživovo chudobný.",
   "sensitivity": null
  },
  {
   "rx": "zemiak|brambor|potato",
   "key": "zemiaky",
   "name": "Zemiaky / zemiakové vločky",
   "category": "zelenina_ovocie",
   "classification": "pomenovana",
   "score": 70,
   "explanation": "Zdroj energie (škrobu), bežná náhrada obilia v krmivách bez obilnín.",
   "sensitivity": null
  },
  {
   "rx": "rozpustna vlaknina|prirodna vlaknina|rastlinne vlakn|bavne vlakn|zmes rastlinnych vlakien|fermentovatelna vlaknina|lignocel|celuloz|cellulos|drevit",
   "key": "celuloza",
   "name": "Celulóza / lignocelulóza",
   "category": "vlaknina",
   "classification": "spracovana",
   "score": 50,
   "explanation": "Nerozpustná vláknina (často z dreva). Pomáha pri sýtosti a tvorbe stolice, ale nemá výživovú hodnotu – vo väčšom množstve je to plnivo.",
   "sensitivity": null
  },
  {
   "rx": "cukrovk|cukrovar|cukrov\\w* (rez|odrez|rizk)|odcukr|repov\\w* kusk|repat|beta vulgaris|^(?!.*cerven).*(repn|repne|repy\\b|repa\\b|cukrov[a]? rep|beet)",
   "key": "repna-duzina",
   "name": "Repná dužina / repné rezky",
   "category": "vlaknina",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Vláknina z cukrovej repy (cukor je odstránený). Podporuje trávenie a pevnú stolicu.",
   "sensitivity": null
  },
  {
   "rx": "pektin|psyl|supky drobnych semien|guarov|psyllium|plantago|skorocel",
   "key": "psyllium",
   "name": "Psyllium (skorocel)",
   "category": "vlaknina",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Rozpustná vláknina, ktorá reguluje trávenie a stolicu.",
   "sensitivity": null
  },
  {
   "rx": "otrub|bran\\b",
   "key": "otruby",
   "name": "Otruby",
   "category": "vlaknina",
   "classification": "pomenovana",
   "score": 65,
   "explanation": "Obalové časti zŕn – zdroj vlákniny. Výživovo málo hodnotné.",
   "sensitivity": "obilniny"
  },
  {
   "rx": "macrogard|oligofrukt|topinambur|maslov|soli mastnych kyselin|sol\\w* mastn\\w* kyselin|fructo|fruktosach|fruktool|fermentacne produkty|chitosan|\\bxos\\b|xylo.?oligo|\\bgos\\b|galakto.?oligo|f\\.o\\.s|butyrat|cakank|cekank|inulin|chicor|frukto.?oligo|fos\\b|manan|mannan|mos\\b|glukan|oligosachar|prebiot|bunkove steny kvas",
   "key": "prebiotika",
   "name": "Prebiotiká (čakanka, inulín, FOS, MOS)",
   "category": "vlaknina",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Látky, ktoré slúžia ako potrava pre prospešné črevné baktérie a podporujú zdravé trávenie a imunitu.",
   "sensitivity": null
  },
  {
   "rx": "msm|methylsulfonyl|elastin|chondoit|hexaen|^mastne kyseliny|dimethylsulfon|hyaluron|glykozaminoglykan|chondro|petagile|klbovy protektor|gluokzamin|glukozamin|glukosamin|skorapk|skořápk|koryš|korys|glukozam|glukosam|glucosam|chondroit|kolagen|collagen|zelenoust|zelenoš|green.?lipped|msm\\b|metylsulfonyl|chrupav|cartilag",
   "key": "klby",
   "name": "Glukozamín / chondroitín / kolagén",
   "category": "prisada",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Látky prirodzene sa vyskytujúce v chrupavkách. Pridávajú sa na podporu kĺbov.",
   "sensitivity": null
  },
  {
   "rx": "cyberlindnera|methylococcus|protein z bakterie|pivovar|brewer|kvasn|drozdi|kvasinky|yeast|saccharomyc",
   "key": "kvasnice",
   "name": "Kvasnice / pivovarské kvasnice",
   "category": "prisada",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Zdroj vitamínov skupiny B, bielkovín a látok podporujúcich imunitu. Zlepšujú aj chuť.",
   "sensitivity": null
  },
  {
   "rx": "inaktivovan\\w* bakter|acidophil|deaktivovane bakter|probiot|enterococc|enterokok|faecium|pediococc|streptococc|boulardii|lactobac|bacillus|bifido|postbiot",
   "key": "probiotika",
   "name": "Probiotiká / postbiotiká",
   "category": "prisada",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Prospešné baktérie (alebo ich produkty) na podporu črevnej mikroflóry.",
   "sensitivity": null
  },
  {
   "rx": "yuc|yuk|jucc|mohav|palma mohave|yuka|juka|yuc+a|juk[aoy]|juky",
   "key": "yucca",
   "name": "Yucca schidigera",
   "category": "prisada",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Výťažok z rastliny yucca – znižuje zápach stolice a podporuje trávenie.",
   "sensitivity": null
  },
  {
   "rx": "ascophyllum|spire|spiru|morsk\\w* rad|rias|ras[ay]\\b|riasy|riasa|kelp|chaluh|spirulin|chlorel|alga|schizochytr|morsk[aá] trav|seaweed",
   "key": "riasy",
   "name": "Morské riasy / spirulina",
   "category": "prisada",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Prírodný zdroj minerálov, jódu a pri niektorých riasach aj omega-3 mastných kyselín.",
   "sensitivity": null
  },
  {
   "rx": "zltk|vajc|vajic|vajec|vejc|egg",
   "key": "vajcia",
   "name": "Vajcia",
   "category": "maso",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Vysoko stráviteľná živočíšna bielkovina s výbornou biologickou hodnotou.",
   "sensitivity": null
  },
  {
   "rx": "mlie[cč]n|mledziv|mliecn\\w* protein|kazein|kolostr|colostr|mliek|mlec|syr\\b|syrov|srvatk|whey|\\bmilk(?! thistle)|cheese|jogurt|tvaroh",
   "key": "mliecne",
   "name": "Mlieko a mliečne výrobky",
   "category": "ine",
   "classification": "pomenovana",
   "score": 55,
   "explanation": "Mliečne zložky zlepšujú chuť. Dospelé psy však laktózu často zle trávia.",
   "sensitivity": null
  },
  {
   "rx": "lieciv\\w* (hlin|il)|\\buhlie|kremenit|microzeogen|kremen\\b|drevene \\(?aktivne\\)? uhlie|lignosulfat|mineral|nerast",
   "key": "mineralne-latky",
   "name": "Minerálne látky",
   "category": "vitaminy_mineraly",
   "classification": "nespecifikovana",
   "score": 75,
   "explanation": "Zmes minerálov (vápnik, fosfor, sodík…) potrebná pre kompletnú výživu. Bežné, ale bez bližšieho rozpisu.",
   "sensitivity": null
  },
  {
   "rx": "chlorid sodn|kuchynsk[aá] sol|\\bsol\\b|soľ|sodium chlor",
   "key": "sol",
   "name": "Soľ (chlorid sodný)",
   "category": "vitaminy_mineraly",
   "classification": "pomenovana",
   "score": 70,
   "explanation": "Zdroj sodíka. V malom množstve potrebná, vo väčšom zlepšuje chuť a zvyšuje pitie.",
   "sensitivity": null
  },
  {
   "rx": "chelat|chlorid vapenat|jojan|monohydrat|pentahydrat|chlorid drasel|uhlicitan vapen|fosforecnan|fosfat|vapnik|kalcium|calcium|draslik|horcik|magnez|oxid horecn|vajecne skrup|vajecn[aá] skrup|egg ?shell|kostn[aá] mucka",
   "key": "mineraly-konkretne",
   "name": "Konkrétne minerály (vápnik, draslík, fosfor…)",
   "category": "vitaminy_mineraly",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Konkrétne uvedený minerál potrebný na vyváženie výživy.",
   "sensitivity": null
  },
  {
   "rx": "arginin|glutamin|lyzin|methionin|betain|pyridoxin|tiamin|riboflavin|pantoth|kolin chlorid|premix|vit\\. ?[a-z]|nukleotid|vitamin|taurin|karnitin|carnitin|cholin|biotin|niacin|kyselina listov|pantoten|lysin|metionin|tryptofan|aminokysel",
   "key": "vitaminy",
   "name": "Vitamíny / aminokyseliny",
   "category": "vitaminy_mineraly",
   "classification": "pomenovana",
   "score": 90,
   "explanation": "Doplnené vitamíny alebo aminokyseliny, ktoré zabezpečujú kompletnú výživu.",
   "sensitivity": null
  },
  {
   "rx": "^antioxidanty?$|^antioxidacne latky$|^konzervacne latky a antioxid",
   "key": "antioxidanty-nespec",
   "name": "Antioxidanty (bez uvedenia druhu)",
   "category": "prisada",
   "classification": "nespecifikovana",
   "score": 50,
   "explanation": "Látky chrániace tuky pred žltnutím. Nie je uvedené, či ide o prírodné (tokoferoly, rozmarín) alebo syntetické.",
   "sensitivity": null
  },
  {
   "rx": "tokoferol|rozmarin.*extrakt|extrakt z rozmar|vytazok z rozmar|rosemary|antioxid|kyselina citron|askorb",
   "key": "prirodne-antioxidanty",
   "name": "Prírodné antioxidanty (tokoferoly, rozmarín)",
   "category": "prisada",
   "classification": "pomenovana",
   "score": 90,
   "explanation": "Prírodné látky, ktoré chránia tuky v granulách pred žltnutím. Lepšia alternatíva syntetických konzervantov.",
   "sensitivity": null
  },
  {
   "rx": "^lan$|lanov|lnen|lnene|linseed|flax|\\bkonope\\b|konopn|hemp|cannabis|konope siate",
   "key": "lan",
   "name": "Ľan a konope (semienko, olej, múka)",
   "category": "tuk_olej",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Ľan a konope sú zdrojom omega-3 mastných kyselín (ALA) a vlákniny – podporujú kožu a srsť. Najhodnotnejšie z rastlinných olejov a semien.",
   "sensitivity": null
  },
  {
   "rx": "palmov|palm\\b|palm oil",
   "key": "palmovy-olej",
   "name": "Palmový olej",
   "category": "tuk_olej",
   "classification": "pomenovana",
   "score": 45,
   "explanation": "Lacný rastlinný tuk s nízkym obsahom esenciálnych mastných kyselín. Pre psa výživovo málo prínosný.",
   "sensitivity": null
  },
  {
   "rx": "sojov[yý] olej|soy(bean)? oil",
   "key": "sojovy-olej",
   "name": "Sójový olej",
   "category": "tuk_olej",
   "classification": "pomenovana",
   "score": 58,
   "explanation": "Lacný rastlinný olej s prevahou omega-6 mastných kyselín. Lacnejšia a menej hodnotná náhrada živočíšnych a rybích tukov.",
   "sensitivity": null
  },
  {
   "rx": "bodliak|thistle oil|slnecnic|slunecnic|sunflower|repkov[aá] drvin|kukuricn[yý] olej|svetlicov|safflower",
   "key": "rastlinne-oleje-lacne",
   "name": "Slnečnicový a podobné oleje",
   "category": "tuk_olej",
   "classification": "pomenovana",
   "score": 58,
   "explanation": "Lacné rastlinné oleje s veľkou prevahou omega-6 a takmer bez omega-3 mastných kyselín (slnečnicový, kukuričný, svetlicový). Pre psa výrazne menej hodnotné ako živočíšne tuky alebo ľanový a konopný olej.",
   "sensitivity": null
  },
  {
   "rx": "repkov[yý] olej|rapeseed oil|canola|brutnak|borage|kameli|koprovy olej|hubovy olej|triglycerid|\\bmct\\b|kokos|coconut|olivov|olive|pupalk|borak|chia|tekvicov[eé] semi|semienk",
   "key": "rastlinne-oleje-semena",
   "name": "Ostatné rastlinné oleje a semená (repkový, olivový, kokosový…)",
   "category": "tuk_olej",
   "classification": "pomenovana",
   "score": 78,
   "explanation": "Konkrétne pomenovaný rastlinný olej alebo semeno – zdroj energie a mastných kyselín. Hodnotnejší ako slnečnicový, menej ako ľan a konope.",
   "sensitivity": null
  },
  {
   "rx": "zmes\\w* (rastlinn\\w* )?olej|studenolisovana zmes|frakcie rastlinn|izolat z rastlinnych tukov|rastlinn[yý] olej|rastlinne oleje|rastlinny tuk|rastlinne tuky|vegetable oil",
   "key": "rastlinny-olej-nespec",
   "name": "Rastlinný olej (bez uvedenia zdroja)",
   "category": "tuk_olej",
   "classification": "nespecifikovana",
   "score": 40,
   "explanation": "Rastlinný olej bez uvedenia, z akej rastliny je. Nevieme posúdiť jeho kvalitu ani pomer mastných kyselín.",
   "sensitivity": null
  },
  {
   "rx": "paprik|^pyre$|pyre \\(|listy z cervenej|turin|cervene rep|mrkev|articok|artycok|karotk|\\bdyn[aey]|maslova dyna|okruhlic|listy cervenej repy|klick|klicky|sprout|pastyniak|pastynak|pastrnak|pastinak|parsnip|okurk|uhork|cucumber|cerven[a]? rep|mrkv|tekvic|dyne|dýn|pumpkin|carrot|spenat|spinach|brokol|kapust|kel\\b|cuket|zucchin|petrzl|parsley|zeler|celer|cvikl|repa cerven|paradajk|rajc|tomat|hrasok zelen|zelenin|vegetab|pastrnak|pastinak|cibul|fenikel|fenykl|artici|spargl|pazitk|redkev|salat|pazit|batat",
   "key": "zelenina",
   "name": "Zelenina",
   "category": "zelenina_ovocie",
   "classification": "pomenovana",
   "score": 90,
   "explanation": "Zelenina dodáva vlákninu, vitamíny a antioxidanty. Zvyčajne je jej v granulách malé množstvo.",
   "sensitivity": null
  },
  {
   "rx": "baobab|kustovnic|goji|klikv|morus|pomeranc|melon|cantaloup|borovk|vaccinium|rohovnik|carob|sipek|sipk|kiwi|papaj|muchovnik|serviceberr|svestk|merun|jablk|jablc|jablec|apple|hrus|pear|brusnic|cranberr|cucoried|boruvk|blueberr|malin|raspberr|jahod|strawb|rakytn|sea ?buckthorn|sipk|rose ?hip|baz|elderb|aron|ostruzin|cerni|banan|ovoc|fruit|citrus|pomaran|grep|granat|goji|acerol|ribezl|ribez|visn|ceresn|slivk|marhul|mango|papay|ananas|datl",
   "key": "ovocie",
   "name": "Ovocie a bobuľoviny",
   "category": "zelenina_ovocie",
   "classification": "pomenovana",
   "score": 90,
   "explanation": "Ovocie a bobuľoviny sú zdrojom vitamínov a antioxidantov. V granulách býva v malom množstve.",
   "sensitivity": null
  },
  {
   "rx": "lubovnik|prhlav|jalov|borievk|diabolsk|harpagoph|\\bbriz|kopriv|hermanek|^plody$|pieporn|\\bmaty\\b|cannabis|phyllant|kevanell|semenovk|piskavic|polyfenol|axamiet|imunoglobulin|zensen|slez|vres|chmel|urtica|carlina|mesacnik|mesick|kukrkum|aksamit|indick\\w* ruz|opuntia|garcinia|aronia|rastlinne extrakty|susene mlete rastliny|produkty spracovania rastlin|produkty ziskane spracovanim rastlin|plody \\[|rumancek|eugenia|syzygium|pupav|grecke seno|majoran|tagetes|petrzel\\b|rumanc|gastan|repik|materin|dobromysel|srdcovnik|leonurus|motherwort|ligurcek|lovage|patrzel|kopr\\b|kopor|dill|piskavic|senovk|fenugreek|fenikl|fenykl|pampelisk|boswell|lespedez|list brez|brezov|birch|indick[aa] ruz|ruzov[eaý] kvet|konope siate|gastanov|kastan|rozmaryn|korian|grifola|tanin|rozmarin|tymian|kurkum|turmeric|zazvor|ginger|petrzlen|bazalk|oregan|harmanc|kamil|camomil|chamomil|medovk|mata|mint|zihlav|nettle|pestrec|silymar|milk thistle|lopuch|burdock|pupava|dandelion|levand|lavend|ibis|marshmallow|alfalfa|lucern|bylin|herb|koren|root|klincek|clove|skorica|cinnamon|cesnak|garlic|kmin|anyz|horc|imel|rebrick|cernic|zemezl|echinac|ginkgo|ginseng|sedmokr|nechtik|marigold|ostruzin|zihlav|reishi|shiitake|hliv|huby|mushroom",
   "key": "bylinky",
   "name": "Bylinky a koreniny",
   "category": "prisada",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Kvalitné prírodné suroviny pridávané v malom množstve na podporu trávenia, imunity alebo chuti.",
   "sensitivity": null
  }
 ],
 "EXTRA": [
  {
   "rx": "cibul|\\bpor\\b|porek|porik|\\bleek",
   "key": "cibula-por",
   "name": "Cibuľa / pór",
   "category": "zelenina_ovocie",
   "classification": "pomenovana",
   "score": 20,
   "explanation": "Cibuľa a pór obsahujú látky, ktoré poškodzujú červené krvinky psa. Do krmiva pre psov nepatria.",
   "sensitivity": null
  },
  {
   "rx": "hrozn",
   "key": "hrozno",
   "name": "Hrozno, výlisky alebo extrakt z hrozna",
   "category": "zelenina_ovocie",
   "classification": "spracovana",
   "score": 50,
   "explanation": "Hrozno je pre psov toxické. Extrakt zo semien sa používa ako antioxidant v malom množstve; bezpečnosť výliskov nie je istá.",
   "sensitivity": null
  },
  {
   "rx": "plazmatick|hemoglobin|krvn\\w* muck|krvna|^krv$",
   "key": "krvne-produkty",
   "name": "Krvné produkty (plazma, hemoglobín)",
   "category": "zivocisny_vedlajsi_produkt",
   "classification": "spracovana",
   "score": 40,
   "explanation": "Bielkoviny z krvi bitúnkových zvierat. Lacný zdroj bielkovín a železa; nie je to mäso.",
   "sensitivity": null
  },
  {
   "rx": "kost[ií]?\\b|kosti\\b|kostn\\w* (muck|mlet)|mlete kosti",
   "key": "kosti",
   "name": "Mleté kosti",
   "category": "zivocisny_vedlajsi_produkt",
   "classification": "spracovana",
   "score": 60,
   "explanation": "Mleté kosti – prírodný zdroj vápnika a fosforu. Vedľajší produkt, nie mäso.",
   "sensitivity": null
  },
  {
   "rx": "^srdce|^pluca|^zaludok|bachor|drsk|vazivov",
   "key": "vnutornosti-nespec",
   "name": "Vnútornosti (bez uvedenia zvieraťa)",
   "category": "zivocisny_vedlajsi_produkt",
   "classification": "spracovana",
   "score": 65,
   "explanation": "Vnútornosti (srdce, pľúca, žalúdok, bachor) sú výživné, ale nie je uvedené, z akého zvieraťa.",
   "sensitivity": null
  },
  {
   "rx": "mono- a diglycerid|monoglycerid|di- a triglycerid|lipaz",
   "key": "emulgatory",
   "name": "Emulgátory / enzýmy",
   "category": "prisada",
   "classification": "spracovana",
   "score": 60,
   "explanation": "Technologická látka, ktorá spája tuk s ostatnými zložkami alebo pomáha tráveniu tukov. Výživovo bezvýznamná.",
   "sensitivity": null
  },
  {
   "rx": "hydrolyz.*pecen|^pecen|^pecene|hydrolyzovane pecene",
   "key": "pecen-nespecifikovana",
   "name": "Pečeň (bez uvedenia zvieraťa)",
   "category": "zivocisny_vedlajsi_produkt",
   "classification": "spracovana",
   "score": 65,
   "explanation": "Pečeň bez uvedenia zvieraťa – výživovo hodnotná a chutná, ale nevieme, z akého zvieraťa pochádza.",
   "sensitivity": null
  },
  {
   "rx": "rastlinn\\w* protein|rostlinn\\w* bilkovin|rastlinn\\w* bielkovin|extrakt\\w* rastlinn|bielkovinov[yý] (izolat|extrakt)|rastlinny protein|rastlinne proteiny",
   "key": "rastlinna-bielkovina-nespec",
   "name": "Rastlinná bielkovina (bez uvedenia zdroja)",
   "category": "ine",
   "classification": "nespecifikovana",
   "score": 25,
   "explanation": "Bielkovina z rastlín bez uvedenia, z akých. Lacne zvyšuje obsah bielkovín na etikete; pre psa je menej hodnotná ako živočíšna.",
   "sensitivity": null
  },
  {
   "rx": "autolyzat",
   "key": "autolyzat",
   "name": "Autolyzát (bez uvedenia zdroja)",
   "category": "prisada",
   "classification": "nespecifikovana",
   "score": 45,
   "explanation": "Produkt samovoľného rozkladu bielkovín (napr. kvasníc alebo mäsa), slúži na zlepšenie chuti. Zdroj nie je uvedený.",
   "sensitivity": null
  },
  {
   "rx": "kostn\\w* tuk|skvark|lojov|sadlo",
   "key": "tuk-zvysky",
   "name": "Kostný tuk / škvarky (bez uvedenia zvieraťa)",
   "category": "tuk_olej",
   "classification": "nespecifikovana",
   "score": 35,
   "explanation": "Tuk získaný zo zvyškov (kosti, škvarky) bez uvedenia zvieraťa. Zdroj energie a chuti, ale nízkej a neoveriteľnej kvality.",
   "sensitivity": null
  },
  {
   "rx": "glycerin|glycerol|sorbitol|zelatin|gelatin",
   "key": "glycerin",
   "name": "Glycerín / sorbitol",
   "category": "prisada",
   "classification": "spracovana",
   "score": 55,
   "explanation": "Látka udržiavajúca vlhkosť a mäkkosť granúl. Pre výživu psa nemá význam.",
   "sensitivity": null
  },
  {
   "rx": "lecitin|lecithin",
   "key": "lecitin",
   "name": "Lecitín",
   "category": "prisada",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Prírodný emulgátor (zvyčajne zo sóje alebo slnečnice), zdroj fosfolipidov.",
   "sensitivity": null
  },
  {
   "rx": "fulvo|fulvov|klinoptilol|zeolit|bentonit|\\brasel|humin|humac|montmorillon|kremelin|diatom",
   "key": "ilove-mineraly",
   "name": "Íly a ílové minerály (zeolit, rašelina, humínové látky)",
   "category": "vitaminy_mineraly",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Prírodné látky, ktoré viažu toxíny a pomáhajú pri trávení a pevnej stolici.",
   "sensitivity": null
  },
  {
   "rx": "skrupin|^vlaknin|rastlinn[aá] vlaknin|^vlaknina|psylli|cukrovarsk[eé] rezk",
   "key": "vlaknina-rastlinna",
   "name": "Rastlinná vláknina",
   "category": "vlaknina",
   "classification": "nespecifikovana",
   "score": 90,
   "explanation": "Vláknina je pre trávenie dôležitá – podporuje črevá a pocit sýtosti. Nie je však uvedené, z akej rastliny je.",
   "sensitivity": null
  },
  {
   "rx": "caj|green tea|aloe|aksamiet|anyz|aniz|salvi|salvej|sipok|kvaka|kvak|hrebicek|rasc|zeruch|karob|carob|svatojanskeho|citron|limet",
   "key": "bylinky2",
   "name": "Bylinky, čaj a rastlinné extrakty",
   "category": "prisada",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Bylinky a rastlinné extrakty pridané v malom množstve pre chuť alebo podporu trávenia a imunity.",
   "sensitivity": null
  },
  {
   "rx": "lesne plody|lesne bobul|brusink|bobul",
   "key": "ovocie2",
   "name": "Lesné plody a bobuľoviny",
   "category": "zelenina_ovocie",
   "classification": "pomenovana",
   "score": 90,
   "explanation": "Bobuľoviny sú zdrojom vitamínov a antioxidantov. V granulách býva v malom množstve.",
   "sensitivity": null
  },
  {
   "rx": "^e\\d+(\\s+e\\d+)*$|^bezvod|medcu|fosfor|zelezo|zinok|med\\b|mangan|jod|selen|uhlicitan|draslik|sodik|horcik|vapnik|sirany?|oxid",
   "key": "mineraly-konkretne",
   "name": "Konkrétne minerály (vápnik, draslík, fosfor…)",
   "category": "vitaminy_mineraly",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Konkrétne uvedený minerál potrebný na vyváženie výživy.",
   "sensitivity": null
  },
  {
   "rx": "chondroprotekt|omega|\\bdha\\b|\\bepa\\b",
   "key": "klby",
   "name": "Glukozamín / chondroitín / kolagén",
   "category": "prisada",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Látky na podporu kĺbov, srsti a kože pridávané do krmiva.",
   "sensitivity": null
  },
  {
   "rx": "kvasinkov|kvasnicov|^inaktivovane$",
   "key": "kvasnice",
   "name": "Kvasnice / pivovarské kvasnice",
   "category": "prisada",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Zdroj vitamínov skupiny B, bielkovín a látok podporujúcich imunitu. Zlepšujú aj chuť.",
   "sensitivity": null
  }
 ],
 "PRE": [
  {
   "rx": "vaj\\w* skrup|egg ?shell",
   "key": "mineraly-konkretne",
   "name": "Konkrétne minerály (vápnik, draslík, fosfor…)",
   "category": "vitaminy_mineraly",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Konkrétne uvedený minerál potrebný na vyváženie výživy.",
   "sensitivity": null
  },
  {
   "rx": "gastan|pagast|kastan",
   "key": "bylinky",
   "name": "Bylinky a koreniny",
   "category": "prisada",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Kvalitné prírodné suroviny pridávané v malom množstve na podporu trávenia, imunity alebo chuti.",
   "sensitivity": null
  },
  {
   "rx": "kolagen|collagen",
   "key": "klby",
   "name": "Glukozamín / chondroitín / kolagén",
   "category": "prisada",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Látky prirodzene sa vyskytujúce v chrupavkách. Pridávajú sa na podporu kĺbov.",
   "sensitivity": null
  },
  {
   "rx": "skvark",
   "key": "tuk-zvysky",
   "name": "Kostný tuk / škvarky",
   "category": "tuk_olej",
   "classification": "nespecifikovana",
   "score": 35,
   "explanation": "Tuk a zvyšky získané vyškvarením (kosti, škvarky). Lacný vedľajší produkt nízkej kvality.",
   "sensitivity": null
  },
  {
   "rx": "(kurac\\w*|slepac\\w*|prepelic\\w*|kacac\\w*) vaj",
   "key": "vajcia",
   "name": "Vajcia",
   "category": "maso",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Vysoko stráviteľná živočíšna bielkovina s výbornou biologickou hodnotou.",
   "sensitivity": null
  },
  {
   "rx": "svatojansk|karob|carob|rohovnik",
   "key": "karob",
   "name": "Svätojánsky chlieb (karob)",
   "category": "vlaknina",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Plody rohovníka (karob) – rastlina, prírodný zdroj vlákniny. Používa sa aj ako náhrada kakaa.",
   "sensitivity": null
  },
  {
   "rx": "jelen\\w* loj",
   "key": "jeleni-loj",
   "name": "Jelení loj",
   "category": "tuk_olej",
   "classification": "pomenovana",
   "score": 92,
   "explanation": "Tuk z jeleňa – pomenovaný kvalitný živočíšny tuk, zdroj energie a mastných kyselín.",
   "sensitivity": null
  }
 ],
 "ANIMALS": [
  {
   "rx": "stuk|zubac|candat|okun|hejk|morsk\\w* jazyk|ostriez|plotic|morsk\\w* vlk|stavrid|\\bsard",
   "name": "sladkovodná alebo morská ryba",
   "allergen": "ryby"
  },
  {
   "rx": "\\bkon\\b|konsk|\\bkun\\b|horse",
   "name": "konské",
   "allergen": null
  },
  {
   "rx": "pstros",
   "name": "pštrosie",
   "allergen": null
  },
  {
   "rx": "kurac|kurat|kura\\b|kure|kurec|kurc|chicken",
   "name": "kuracie",
   "allergen": "kuracie"
  },
  {
   "rx": "moriak|morc|morka|morky|kruti|kruta|krocan|turkey",
   "name": "morčacie",
   "allergen": null
  },
  {
   "rx": "kacac|kacic|kack|kach|duck",
   "name": "kačacie",
   "allergen": null
  },
  {
   "rx": "husac|husi\\b|hus\\b|goose",
   "name": "husacie",
   "allergen": null
  },
  {
   "rx": "jahn|jehne|lamb|\\bovc|\\bovci",
   "name": "jahňacie",
   "allergen": null
  },
  {
   "rx": "bizon|byvol|buffalo|hovad|hovez|beef|telac|telec|byvol|buvol|angus",
   "name": "hovädzie",
   "allergen": null
  },
  {
   "rx": "^mast$|bravc|vepr|pork|sunk|diviak|diviac|divocak|divocac|kanec|iberic",
   "name": "bravčové",
   "allergen": null
  },
  {
   "rx": "kral|rabbit",
   "name": "králičie",
   "allergen": null
  },
  {
   "rx": "bazant|pheasant",
   "name": "bažantie",
   "allergen": null
  },
  {
   "rx": "\\bsob|sobi|\\blos\\b|los\\*|jelen|srn|dan[ie]e?l|zverin|\\bzver|venison|divin|zajac|zajic|zajec|\\bhare\\b",
   "name": "zverina",
   "allergen": null
  },
  {
   "rx": "koz[ie]|kozi\\b|goat",
   "name": "kozie",
   "allergen": null
  },
  {
   "rx": "kon[ie]|konsk|horse",
   "name": "konské",
   "allergen": null
  },
  {
   "rx": "prepelic|krepelk|quail",
   "name": "prepeličie",
   "allergen": null
  },
  {
   "rx": "pstruh|trout",
   "name": "pstruh",
   "allergen": null
  },
  {
   "rx": "losos|salmon|lachs|^l os$",
   "name": "losos",
   "allergen": null
  },
  {
   "rx": "sled|slaď|herring|heryn|harin",
   "name": "sleď",
   "allergen": null
  },
  {
   "rx": "tresk|cod\\b|treska",
   "name": "treska",
   "allergen": null
  },
  {
   "rx": "tuniak|tuna|tunak",
   "name": "tuniak",
   "allergen": null
  },
  {
   "rx": "sardin|sardel|ancov|anchov",
   "name": "sardinky",
   "allergen": null
  },
  {
   "rx": "makrel",
   "name": "makrela",
   "allergen": null
  },
  {
   "rx": "platesa|platyz|flounder|plaice",
   "name": "platesa",
   "allergen": null
  },
  {
   "rx": "kapor|kapr|carp",
   "name": "kapor",
   "allergen": null
  },
  {
   "rx": "kreviet|krevet|kril|plankton|makkys|korovc|morsk\\w* plod|pancierov|krill|kril\\b|krevet|shrimp|musl|slavk|perna",
   "name": "morské plody",
   "allergen": null
  },
  {
   "rx": "mucn\\w* cerv|cervy|cvrc|larv|hermetia|mucha|branivk|vojak|tenebrio|acheta|kobylk|sarancat",
   "name": "hmyz",
   "allergen": null
  },
  {
   "rx": "hmyz|insect",
   "name": "nešpecifikovaný hmyz",
   "allergen": null
  },
  {
   "rx": "biela ryba|bila ryba|white fish|whitefish|morske ryby|morskych ryb",
   "name": "biela morská ryba",
   "allergen": null
  }
 ],
 "FISH_GENERIC": "\\bryb|\\bryby|fish|menhaden",
 "POULTRY_GENERIC": "hydin|drub|drobez|drotov|drodin|poultry|perutnin",
 "MEAT_GENERIC": "\\bmas[oa]\\b|\\bmaso\\b|meat|\\bmase\\b|masov",
 "JUNK": "^(\\d+([.,]\\d+)? ?kg\\b|\\)|zlozky$|prirodne prisady|zlozenie|slozeni|= ?prirodn|prirodne zlozky|vlhkost|popol|hrub[ya] (popol|vlaknina|tuk|protein)|dostupne balenia|kompletne krmivo|dopln?kove krmivo|susene$|cerstve$|pridavne|technologick|nutricne|analyticke|obsah|metabolizovatel|energia|semena$|semienka$|.*(pridat do kosika|cely popis|platcovia dph|\\bkcal\\b|\\bmj\\b|g ?/ ?denne|denna davka|kg telesnej)|(ktor[aeyiuo]\\w*|ze|aby|ako|cim|vdaka|pre|podpor\\w*|pomaha\\w*|je|ale|a to|co|tak|takze|toto|tohto|krmiv[ao]|receptur\\w*|novinka|nov[aey] receptur\\w*|star[aeyj]\\w* receptur\\w*|nove|vyhody|povod\\w*|zdroj\\w* (bielkovin|sacharidov|proteinov|tukov)|l\\.i\\.p|lahko stravitel\\w*|vysoko stravitel\\w*|dobre stravitel\\w*|velmi dobre|obzvlast|analyza|deklarovane|akostne|znaky|hrube? (oleje|tuky)|tuky? ?:? ?(min\\.)? ?\\d|tuk ?\\d|bielkovin\\w* ?:? ?\\d|proteiny \\d|popel|n-latky|dusikate latky|susina min|lyzin min|metlomin|ca min|p min|na min|me \\(|metaboli\\w*|\\d+ ?[-] ?\\d+|\\d+ \\d+|\\d+ ?mesiac\\w*|vaha|hmotnost|aditiva|pridane latky|pridatne|pridavane|prisady|zusatzstoffe|senzoricke|vybran[ae] aditiva|kompletne specifikacie|typick\\w* (zlozenie|pomer)|vyrobene v|vyrobok obsahuje|dostupne|ekonomicke|zasoba|granule balime|na stiahnutie|komentare|objavte|poteste|odporucane mnozstvo|krmny navod|sposob pouzitia|happy dog|royal canin|perfect fit|concept for life|brit care|rocco|dogex|suche krmivo|adult\\b|puppy\\b|junior\\b|senior\\b|bez obilnin|bez gmo|bez uviazania|bezlepkove|receptura|nizka uhlikova|holisticky|starostlivo|vyvinute|veterinari|vsetky ingrediencie|suroviny pochadzaju|od lokalnych|prirodne suroviny|prirodny digestiv|prirodny konzervacny|jednoduche zlozenie|s klbovou|klbova vyziva|ochrana klbov|kastrovane|lesklu|pevn\\w* stolic|pokozka|imunit\\w*|zdrav\\w*|dieteticke granule|spracovane profesionalnym|setrne|unikatna|optimaln\\w*|idealne|specialn\\w*|100 ?%|=|\\d+ % proteinov|\\d+ g\\b|cerstva$|suchy$|suseny$|hneda$|latky$|komplex$|technicke$|olej$|tuk$|mono-$|inaktivovan[ay]$|hydrolyzovane$|zivinu$|zeleza$|zinku$|oci$|zubov$|slach$|sliach$|pastier$|papagaj$|laktacie$|narodenia$)(?=\\W|$))|^(?:[\\d\\s.,-]*\\d[\\d\\s.,-]*(g|kg|mesiac\\w*|hod\\w*)?[\\d\\s.,-]*$|(do|od) \\d+ ?(kg|hod)|\\d+ x \\d+|.*(udrzateln|absorbuje|granulk|napr\\.|vychov|trening|podstielk|vonkajsieho|potreby tela|chut do jedla|stravitelnemu produktu|dobytok|zatravnen\\w* vybeh|moznostou vybehu|vybeh pod holym|vegetacn|crevnej flory|krv (ani|alebo)|gen\\w*.?manipul|fyziolog|fyzick|pohybliv|prospievaj|detox|antistres|relaxac|vhodn[eay]|plemen|kozu a imunit|upokoj|vytrvalost|kondici|zapch|klbov a sl\\w*ach|pevn\\w* stolic|protizapal|nadu|pxm|aktivita|alergick|veterinarn|kazde susto|srst|leskl|prirodnost|vyzivov|vstrebav|menej trav|ide o |chronick|chronicky|podnikov|prichut|zaistuje|poskytuj|funkciu mozgu|preto|vyrastie|odstav|steniac|vazov|preco je|ziadn\\w* umel|ziadna umel|umele prisady|davk|pamlsk|pitnej vod|novym adult|happy dog|pejsk|uvedene|niektore zlozky|novej receptur|upravte|znizen\\w* obsah|pacient|napomaha|predchadza|znizuje|starostlivost o zuby|stravitelnost|stravitelne zlozenie|vyvazen|tukov a bielkovin|biologickou hodnotou|podporujuc\\w* travenie|upokojuje travenie|traviace (latky|problem)|tazkost|rakusk|nemeck|tablet|pusobi antioxidacn|v baleni|podpora )\\w*|\\W*\\d?\\s*(vysoko stravitelne |purifikovane |cistene |hlavne )?zdroje? (bielkovin|sacharidov)$|prirodn[aeyo]( chut)?$|prirodne$|sekacik\\w*|semenne chloridy$|srot$|trav\\w* (tuk|latky)$|podrobna analyza|tuky? ?:$|tuky min\\.?$|proteiny$|bielkoviny$|zbavene cukru$|bielkoviny zo susen(ych|yc)$|susena biel|susena$|sus$|hydro\\W*$|extrudovan\\w*$|produkty$|hruby popel)(?=\\W|$)|^(neobsahuj\\w*|ani|bez) ",
 "MILK": "kolostr|colostr|mlie?k|mlek|\\bmilk(?! thistle)|\\bsyr|jogurt|tvaroh|srvatk|kazein",
 "MUSSEL": "musl|slavk|perna|zelenoust|green.?lipped",
 "BONES": "^(mlet\\w* |susen\\w* )?(\\w+ )?kost[iy]?\\b",
 "MEAT_SCORES": {
  "cerstve": 100,
  "susene": 100,
  "maso": 100,
  "vnutor": 97,
  "hydrolyz": 30,
  "bielkov": 30,
  "muck": 30,
  "tuk": 92,
  "vyvar": 92
 },
 "FAT_FISH": {},
 "ANIMAL_SCORES": {
  "kuracie": {
   "cerstve": 78,
   "susene": 78,
   "maso": 78,
   "vnutor": 78,
   "hydrolyz": 25,
   "bielkov": 25,
   "muck": 25,
   "tuk": 58,
   "vyvar": 58
  },
  "nešpecifikovaný hmyz": {
   "cerstve": 58,
   "susene": 58,
   "maso": 58,
   "vnutor": 58,
   "tuk": 58,
   "vyvar": 58
  }
 },
 "ANIMAL_NOTES": {
  "kuracie": " Kuracie hodnotíme o stupeň nižšie: patrí medzi najčastejšie potravinové alergény u psov a väčšinou pochádza z intenzívneho chovu.",
  "nešpecifikovaný hmyz": " Nie je uvedené, z akého druhu hmyzu je – nevieme posúdiť jeho kvalitu ani vhodnosť pri alergii."
 },
 "INSECT_SPECIES": "mucn\\w* cerv|cervy|cvrc|larv|hermetia|mucha|branivk|vojak|tenebrio|acheta|kobylk|sarancat",
 "POULTRY_SCORES": {
  "tuk": 50,
  "muck": 25,
  "hydrolyz": 25,
  "bielkov": 25,
  "vyvar": 50,
  "*": 70
 },
 "FISH_SCORES": {
  "tuk": 78,
  "muck": 25,
  "hydrolyz": 25,
  "bielkov": 25,
  "*": 78
 },
 "ANIMAL_FORMS": {
  "kuracie": [
   "adj",
   "kuracie",
   "kuracia",
   "kurací"
  ],
  "morčacie": [
   "adj",
   "morčacie",
   "morčacia",
   "morčací"
  ],
  "kačacie": [
   "adj",
   "kačacie",
   "kačacia",
   "kačací"
  ],
  "husacie": [
   "adj",
   "husacie",
   "husacia",
   "husací"
  ],
  "jahňacie": [
   "adj",
   "jahňacie",
   "jahňacia",
   "jahňací"
  ],
  "hovädzie": [
   "adj",
   "hovädzie",
   "hovädzia",
   "hovädzí"
  ],
  "bravčové": [
   "adj",
   "bravčové",
   "bravčová",
   "bravčový"
  ],
  "králičie": [
   "adj",
   "králičie",
   "králičia",
   "králičí"
  ],
  "bažantie": [
   "adj",
   "bažantie",
   "bažantia",
   "bažantí"
  ],
  "kozie": [
   "adj",
   "kozie",
   "kozia",
   "kozí"
  ],
  "konské": [
   "adj",
   "konské",
   "konská",
   "konský"
  ],
  "prepeličie": [
   "adj",
   "prepeličie",
   "prepeličia",
   "prepeličí"
  ],
  "pštrosie": [
   "adj",
   "pštrosie",
   "pštrosia",
   "pštrosí"
  ],
  "zverina": [
   "adj",
   "zverinové",
   "zverinová",
   "zverinový"
  ],
  "losos": [
   "fish",
   "Losos"
  ],
  "sleď": [
   "fish",
   "Sleď"
  ],
  "treska": [
   "fish",
   "Treska"
  ],
  "tuniak": [
   "fish",
   "Tuniak"
  ],
  "sardinky": [
   "fish",
   "Sardinky a ančovičky"
  ],
  "makrela": [
   "fish",
   "Makrela"
  ],
  "platesa": [
   "fish",
   "Platesa"
  ],
  "kapor": [
   "fish",
   "Kapor"
  ],
  "pstruh": [
   "fish",
   "Pstruh"
  ],
  "biela morská ryba": [
   "fish",
   "Biela morská ryba"
  ],
  "sladkovodná alebo morská ryba": [
   "fish",
   "Iná pomenovaná ryba (šťuka, zubáč, sardela…)"
  ],
  "morské plody": [
   "fish",
   "Morské plody (krevety, kril, kôrovce)"
  ],
  "hmyz": [
   "noun",
   "Hmyz s uvedeným druhom"
  ],
  "nešpecifikovaný hmyz": [
   "noun",
   "Hmyz bez uvedenia druhu"
  ]
 },
 "INSECT_EXPL": {
  "hmyz": "Hmyz s uvedeným druhom (napr. larvy čiernej vojakovej muchy, múčne červy) – kvalitný a dobre stráviteľný zdroj živočíšnych bielkovín, vhodný aj pri alergii na bežné druhy mäsa.",
  "nešpecifikovaný hmyz": "Hmyz ako zdroj živočíšnych bielkovín."
 },
 "INSECT_FORMS": {
  "maso": "{n}",
  "cerstve": "{n}, čerstvý",
  "susene": "{n}, sušený",
  "vnutor": "{n}",
  "hydrolyz": "{n} – hydrolyzovaná bielkovina",
  "bielkov": "{n} – sušená bielkovina (proteín)",
  "muck": "{n} – múčka",
  "tuk": "{n} – tuk",
  "vyvar": "{n} – vývar"
 },
 "NOUN_FORMS": {
  "maso": "{n}",
  "cerstve": "{n} – čerstvé mäso",
  "susene": "{n} – sušené mäso",
  "vnutor": "{n} – vnútornosti",
  "hydrolyz": "{n} – hydrolyzovaná bielkovina",
  "bielkov": "{n} – sušená bielkovina (proteín)",
  "muck": "{n} – múčka",
  "tuk": "{n} – tuk / olej",
  "vyvar": "{n} – vývar"
 },
 "ADJ_FORMS": {
  "maso": "{a} mäso",
  "cerstve": "{a} mäso (čerstvé)",
  "susene": "{a} mäso (sušené)",
  "vnutor": "{a} vnútornosti",
  "hydrolyz": "hydrolyzovaná {af} bielkovina",
  "bielkov": "{af} bielkovina (sušená)",
  "muck": "{af} múčka",
  "tuk": "{am} tuk",
  "vyvar": "{am} vývar"
 },
 "MEAT_EXPL": {
  "cerstve": "Čerstvé mäso z konkrétne pomenovaného zvieraťa – kvalitný zdroj živočíšnych bielkovín. Čerstvé mäso obsahuje asi 70 % vody, takže po vysušení ho v granule zostane podstatne menej, než ukazuje percento na obale.",
  "susene": "Sušené (dehydrované) mäso z konkrétne pomenovaného zvieraťa – koncentrovaný zdroj živočíšnych bielkovín. Percento na obale tu zodpovedá skutočnému podielu v granule lepšie ako pri čerstvom mäse.",
  "maso": "Mäso z konkrétne pomenovaného zvieraťa – kvalitný zdroj živočíšnych bielkovín.",
  "vnutor": "Vnútornosti (pečeň, srdce, žalúdky…) z pomenovaného zvieraťa – výživovo veľmi hodnotné, prirodzene bohaté na vitamíny a minerály.",
  "hydrolyz": "Bielkovina z vedľajších živočíšnych produktov rozložená na menšie časti. Je vysoko spracovaná a používa sa najmä na chuť; z obalu sa nedá zistiť, z ktorých častí zvieraťa je.",
  "bielkov": "Spracovaná živočíšna bielkovina (zahriata, vysušená a pomletá). Podľa práva EÚ patrí do rovnakej kategórie ako múčka a z obalu sa nedá zistiť, z ktorých častí zvieraťa je.",
  "muck": "Pomleté vedľajšie produkty z bitúnkov (môžu obsahovať kosti, kožu, chrupavky). Z obalu sa nedá zistiť, z ktorých častí zvieraťa je; bielkoviny sú horšie stráviteľné ako z mäsa.",
  "tuk": "Tuk z pomenovaného zvieraťa – kvalitný zdroj energie a mastných kyselín.",
  "vyvar": "Vývar alebo omáčka z pomenovaného zvieraťa – kvalitná surovina, ktorá zlepšuje chuť a dodáva vlhkosť."
 },
 "FISH_OIL_EXPL": "Olej z pomenovanej ryby alebo morských živočíchov – kvalitný zdroj omega-3 mastných kyselín (EPA, DHA) pre kožu, srsť a kĺby.",
 "GENERIC_FORMS": {
  "hydina": [
   "hydinové",
   "hydinová",
   "hydinový"
  ],
  "ryba": [
   "rybie",
   "rybia",
   "rybí"
  ]
 },
 "GEN_FORMS": {
  "maso": "{a} mäso",
  "cerstve": "{a} mäso, čerstvé",
  "susene": "{a} mäso, sušené",
  "vnutor": "{a} vnútornosti",
  "hydrolyz": "hydrolyzovaná {af} bielkovina",
  "bielkov": "{af} bielkovina, sušená",
  "muck": "{af} múčka",
  "tuk": "{am} tuk / olej",
  "vyvar": "{am} vývar"
 }
};
