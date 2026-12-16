"""Pravidlá hodnotenia zložiek granúl (metodika v1.0 – návrh).

Každá zložka dostane: kanonický kľúč, názov, kategóriu, klasifikáciu, skóre 0–100,
farbu a vysvetlenie v ľudskej reči. Farby: zelená 90–100, žltá 70–89,
oranžová 50–69, červená 0–49. Nerozpoznaná zložka = šedá (nehodnotí sa, ide do fronty).
"""
import re, unicodedata

def color(score):
    if score is None: return 'seda'
    return 'zelena' if score >= 90 else 'zlta' if score >= 70 else 'oranzova' if score >= 50 else 'cervena'

def deacc(s):
    return unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()

# ---------- zvieratá (pomenovaný zdroj) ----------
ANIMALS = [
    (r'stuk|zubac|candat|okun|hejk|morsk\w* jazyk|ostriez|plotic|morsk\w* vlk|stavrid|\bsard', 'sladkovodná alebo morská ryba', 'ryby'),
    (r'\bkon\b|konsk|\bkun\b|horse', 'konské', None),
    (r'pstros', 'pštrosie', None),  # (regex bez diakritiky, slovenský názov, alergén?)
    (r'kurac|kurat|kura\b|kure|kurec|kurc|chicken', 'kuracie', 'kuracie'),
    (r'moriak|morc|morka|morky|kruti|kruta|krocan|turkey', 'morčacie', None),
    (r'kacac|kacic|kack|kach|duck', 'kačacie', None),
    (r'husac|husi\b|hus\b|goose', 'husacie', None),
    (r'jahn|jehne|lamb|\bovc|\bovci', 'jahňacie', None),
    (r'bizon|byvol|buffalo|hovad|hovez|beef|telac|telec|byvol|buvol|angus', 'hovädzie', None),
    (r'^mast$|bravc|vepr|pork|sunk|diviak|diviac|divocak|divocac|kanec|iberic', 'bravčové', None),
    (r'kral|rabbit', 'králičie', None),
    (r'bazant|pheasant', 'bažantie', None),
    (r'\bsob|sobi|\blos\b|los\*|jelen|srn|dan[ie]e?l|zverin|\bzver|venison|divin|zajac|zajic|zajec|\bhare\b', 'zverina', None),
    (r'koz[ie]|kozi\b|goat', 'kozie', None),
    (r'kon[ie]|konsk|horse', 'konské', None),
    (r'prepelic|krepelk|quail', 'prepeličie', None),
    (r'pstruh|trout', 'pstruh', None),
    (r'losos|salmon|lachs|^l os$', 'losos', None),
    (r'sled|slaď|herring|heryn|harin', 'sleď', None),
    (r'tresk|cod\b|treska', 'treska', None),
    (r'tuniak|tuna|tunak', 'tuniak', None),
    (r'sardin|sardel|ancov|anchov', 'sardinky', None),
    (r'makrel', 'makrela', None),
    (r'platesa|platyz|flounder|plaice', 'platesa', None),
    (r'kapor|kapr|carp', 'kapor', None),
    (r'kreviet|krevet|kril|plankton|makkys|korovc|morsk\w* plod|pancierov|krill|kril\b|krevet|shrimp|musl|slavk|perna', 'morské plody', None),
    (r'mucn\w* cerv|cervy|cvrc|larv|hermetia|mucha|branivk|vojak|tenebrio|acheta|kobylk|sarancat', 'hmyz', None),
    (r'hmyz|insect', 'nešpecifikovaný hmyz', None),
    (r'biela ryba|bila ryba|white fish|whitefish|morske ryby|morskych ryb', 'biela morská ryba', None),
]
FISH_GENERIC = r'\bryb|\bryby|fish|menhaden'
POULTRY_GENERIC = r'hydin|drub|drobez|drotov|drodin|poultry|perutnin'
MEAT_GENERIC = r'\bmas[oa]\b|\bmaso\b|meat|\bmase\b|masov'

def animal_of(t):
    for rx, name, allerg in ANIMALS:
        if re.search(rx, t): return name, allerg
    return None, None

# ---------- slovník konkrétnych zložiek (poradie = priorita) ----------
# (regex na text bez diakritiky, kľúč, názov, kategória, klasifikácia, skóre, vysvetlenie, citlivosť)
D = [
 # --- nešpecifikované živočíšne zdroje (červené) ---
 (r'^(?!.*(rastlin|\bbez\b))(?=.*(^(?!.*hydrol).*zivocisn\w* (bielkovin|protein)|protein\w* zivocisn|produkty zivocisn|zivocisne produkty|vyrob\w* zivocisn|vedlajsie zivocisne|fermentovane bielkoviny|vedlajsie vyrobky zivocisn|masokostna drt|kostna drt|vedlajsie produkty|vedlajsich produkt|vedlejsi produkt|by-product|by product|derivat|odvodene|odvozene))', 'zivocisne-vedlajsie-produkty', 'Živočíšne vedľajšie produkty / deriváty', 'zivocisny_vedlajsi_produkt', 'nespecifikovana', 15,
  'Súhrnné označenie pre časti zvierat, ktoré nie sú svalovinou (môžu to byť vnútornosti, ale aj menej hodnotné časti). Etiketa neuvádza, z akého zvieraťa ani z akých častí – nedá sa overiť, čo pes naozaj je.', None),
 (r'^masa?( a| &)? ?zivocis|^maso a|^masove? mucky|^mas[ao]vá? mucka|^masova mucka|^zivocisne bielkoviny$|^zivocisna bielkovina|^zivocisne proteiny|^zivocisne mucky|^mucka zo zivocis', 'maso-nespecifikovane', 'Mäso / mäsová múčka bez uvedenia zvieraťa', 'zivocisny_vedlajsi_produkt', 'nespecifikovana', 20,
  'Mäso alebo múčka bez uvedenia, z akého zvieraťa pochádza. Pri alergii sa nedá overiť a nie je jasná ani kvalita surovín.', None),
 (r'^hydroli[sz](?!.*skrob)|^hydrolyzovan\w* bilkovin|^hydrolyzat\d*$|^hydrolyzovan\w* jaro$|digest|z peria|perov\w* muck|hydrolyzovane proteiny|hydrolyzovan\w* zdroj|hydrolys\w* animal protein|traviace zvysky|^hydrolyzovan[aá] bielkovin|^hydrolyzovane bielkoviny|^hydrolyzovany protein|^zdroje bielkovin|^lahko stravitelne bielkoviny|hydrolyz.*zivocis|zivocis.*hydrolyz|^hydrolyzovane bielkoviny$|^bielkovinovy hydrolyzat|^proteinovy hydrolyzat|^hydrolyzat bielkovin', 'hydrolyzat-nespecifikovany', 'Hydrolyzované bielkoviny (bez uvedenia zdroja)', 'zivocisny_vedlajsi_produkt', 'nespecifikovana', 20,
  'Bielkoviny rozložené na menšie časti – zlepšujú chuť a sú ľahšie stráviteľné. Nie je však uvedené, z čoho pochádzajú, takže sa nedá overiť pôvod ani vhodnosť pri alergii.', None),
 (r'cisten\w* zivocisn\w* tuk|^animal fats?$|^zivocisn[ey] tuky?$|^zivocisne tuky|^tuky? zivocis|^zivocisny tuk', 'zivocisny-tuk-nespecifikovany', 'Živočíšny tuk (bez uvedenia zvieraťa)', 'tuk_olej', 'nespecifikovana', 30,
  'Tuk zo zvierat bez uvedenia druhu. Dodáva energiu a chuť, ale nevieme, odkiaľ pochádza.', None),
 (r'^oleje? a tuky|^tuky a oleje|^oleje$|^tuky$', 'oleje-a-tuky', 'Oleje a tuky (bez uvedenia zdroja)', 'tuk_olej', 'nespecifikovana', 20,
  'Zmes tukov a olejov bez uvedenia, či sú živočíšne alebo rastlinné a z čoho. Výrobca tak môže meniť suroviny bez zmeny etikety.', None),
 (r'^ryby a vedlajsie|^ryby a produkty|^ryby a derivat|^rybie vedlajsie', 'ryby-vedlajsie-produkty', 'Ryby a vedľajšie produkty z rýb', 'zivocisny_vedlajsi_produkt', 'nespecifikovana', 25,
  'Ryby a ich zvyšky bez uvedenia druhu. Nevieme, aké ryby ani aké časti obsahuje.', None),
 (r'^(?!.*svatojansk)(?=.*(rezance|tycinka zo susien|susienk|pekarensk|pecivo|chlieb))', 'pekarenske-vyrobky', 'Pekárenské výrobky', 'ine', 'nespecifikovana', 15,
  'Zvyšky pečiva a pekárenských výrobkov. Lacný zdroj škrobu bez výživovej pridanej hodnoty pre psa.', None),
 (r'vedlajsie rastlin|vedlajs.*rastlin|produkty zo spracovania rastlin|specificke zlozky|rastlinne vedlajs|rastlinneho povodu|zeleninove vedlajs|^derivaty rastl|^vedlajsie produkty rastl', 'rastlinne-vedlajsie-produkty', 'Vedľajšie produkty rastlinného pôvodu', 'ine', 'nespecifikovana', 15,
  'Zvyšky zo spracovania rastlín bez bližšieho určenia. Nevieme, čo presne obsahuje.', None),
 # --- umelé a cukry (červené) ---
 (r'farbiv|farbiaci|barvivo|colorant|e1[0-9]{2}\b|tartrazin|oxid titanic', 'farbiva', 'Farbivá', 'prisada', 'spracovana', 5,
  'Farbivo pridané kvôli vzhľadu granúl. Pre psa nemá žiadnu funkciu – je tam pre oko človeka.', None),
 (r'^konzervant|^konzervacne latky|\bbha\b|\bbht\b|etoxych|ethoxyqu|propylgal|propylenglyk|propylene glyc|\be32[01]\b|\be324\b|sorban draseln|benzoan', 'syntet-konzervanty', 'Syntetické konzervanty / antioxidanty', 'prisada', 'spracovana', 5,
  'Syntetická konzervačná látka. V kvalitných krmivách sa namiesto nej používajú prírodné antioxidanty (napr. tokoferoly, rozmarín).', None),
 (r'glukoz(a|y|ou)\b|cukor|cukry|sacharoz|glukozov[yý] sirup|karamel|melasa|melas|med\b|dextroz|(?<!oligo)fruktoz(?!o)', 'cukor', 'Cukor / sladidlá', 'prisada', 'spracovana', 10,
  'Pridaný cukor alebo sladidlo – zlepšuje chuť, ale pes ho vo výžive nepotrebuje a prispieva k nadváhe a zubnému kameňu.', None),
 (r'^ochucov|^arom|^aromat|^chutov|^flavou?r|zvyraznovac chut|glutaman', 'aromy', 'Arómy (bez uvedenia zdroja)', 'prisada', 'nespecifikovana', 20,
  'Látky na zlepšenie chuti a vône. Ak nie je uvedené, z čoho sú, nevieme posúdiť ich pôvod.', None),
 (r'prirodn\w* (rastlinn\w* )?arom|rostlinne aroma|hypoalergenna aroma|prirodn[ae] arom|prirodne aromat|natural flavou?r|^digest|pecenovy digest', 'prirodne-aromy', 'Prírodné arómy / digest', 'prisada', 'spracovana', 30,
  'Chuťové látky bez uvedenia, z čoho sú (často z hydrolyzovaných živočíšnych tkanív). Nevieme, čo pes naozaj je.', None),
 # --- obilniny a ich frakcie ---
 (r'kukuric.*(lepok|glut|bielkovin|protein)|corn gluten|maize gluten', 'kukuricny-lepok', 'Kukuričný lepok / kukuričná bielkovina', 'obilnina', 'spracovana', 35,
  'Bielkovinová frakcia z kukurice, zvyšok po výrobe škrobu. Lacne zvyšuje číslo „bielkoviny“ na etikete, ale rastlinná bielkovina je pre psa menej hodnotná ako živočíšna.', 'obilniny'),
 (r'psenic.*(lepok|glut|bielkovin|protein)|wheat gluten', 'psenicny-lepok', 'Pšeničný lepok', 'obilnina', 'spracovana', 35,
  'Bielkovina z pšenice. Lacne zvyšuje obsah bielkovín na etikete; pre psy citlivé na lepok nevhodná.', 'obilniny'),
 (r'^obilnin|^obilie|^cereal|^zmes obilnin', 'obilniny-nespecifikovane', 'Obilniny (bez uvedenia druhu)', 'obilnina', 'nespecifikovana', 30,
  'Obilniny bez uvedenia, o ktoré ide. Výrobca môže ich zloženie meniť podľa ceny suroviny.', 'obilniny'),
 (r'kukur|corn|maize', 'kukurica', 'Kukurica', 'obilnina', 'pomenovana', 55,
  'Obilnina, lacný zdroj energie (škrobu) a pojivo granúl. Nutrične slabšia ako mäso; ak je vysoko v zložení, granula je postavená skôr na obilí ako na mäse.', 'obilniny'),
 (r'psenic|wheat|psenice', 'psenica', 'Pšenica', 'obilnina', 'pomenovana', 50,
  'Obilnina, lacný zdroj energie a pojivo. Obsahuje lepok – niektoré psy na ňu reagujú citlivo (trávenie, koža).', 'obilniny'),
 (r'^(?!.*olej)(?=.*(soj|soya|soy\b|soybean))', 'soja', 'Sója / sójová múka', 'strukovina', 'pomenovana', 30,
  'Lacný rastlinný zdroj bielkovín. Zvyšuje číslo bielkovín na etikete, je častým alergénom a môže spôsobovať plynatosť.', 'strukoviny'),
 (r'(ryz|rice|zemiak|brambor|potato|okreh|lemna|duckweed|slnecnic|sunflower|fava|lupin|konop|hemp)\w*\s+(protein|bielkovin)|(protein|bielkovin)\w*\s+(z|zo)\s+(ryz|zemiak|okreh|lemn|slnecnic|konop)', 'rastlinne-proteiny', 'Rastlinný proteín (ryžový, zemiakový, z okrehku…)', 'ine', 'spracovana', 30,
  'Bielkovina oddelená z rastliny. Lacne zvyšuje obsah bielkovín na etikete, takže krmivo vyzerá „mäsitejšie“, než je.', None),
 (r'(ryz|ovsen|psenic|kukuric).*otrub', 'otruby', 'Otruby', 'vlaknina', 'pomenovana', 65,
  'Obalové časti zŕn – zdroj vlákniny. Výživovo málo hodnotné.', 'obilniny'),
 (r'hneda ryz|celozrnn[aá] ryz|natural rice|brown rice|ryza natural', 'hneda-ryza', 'Hnedá / celozrnná ryža', 'obilnina', 'pomenovana', 92,
  'Celozrnná ryža – zdroj energie a vlákniny, dobre stráviteľná.', 'obilniny'),
 (r'ryz|rice|rys\b|ryze', 'ryza', 'Ryža', 'obilnina', 'pomenovana', 92,
  'Ľahko stráviteľný zdroj energie (sacharidov), vhodný aj pre citlivé trávenie.', 'obilniny'),
 (r'ovos|oves|ovsen|oat', 'ovos', 'Ovos / ovsené vločky', 'obilnina', 'pomenovana', 78,
  'Obilnina s vlákninou a beta-glukánmi, šetrná k tráveniu.', 'obilniny'),
 (r'sladov|\bslad\b|malt|jacm|jecm|barley', 'jacmen', 'Jačmeň', 'obilnina', 'pomenovana', 72,
  'Obilnina, zdroj energie a vlákniny. Obsahuje lepok.', 'obilniny'),
 (r'sorgo|laskavec|amarant|celozrnn|cele zrna|quino|spald|spelt|proso|millet|jahl|cirok|sorghum|pohan|buckwheat|quinoa|kinoa|amarant|tritikal|raz\b|rasz|zito|rye', 'ine-obilniny', 'Proso / cirok / špalda / pohánka / quinoa', 'obilnina', 'pomenovana', 75,
  'Menej bežná obilnina alebo pseudoobilnina – zdroj energie a vlákniny.', 'obilniny'),
 # --- strukoviny ---
 (r'(hrach|hras|pea|sosovic|cocka|lentil|cicer|cizrn|chickpea|fazul|fazol|bean|lupin)\w*\s*(muk|mouk|flour|meal)', 'strukoviny-muka', 'Múka zo strukovín (hrachová, šošovicová…)', 'strukovina', 'spracovana', 30,
  'Pomletá strukovina. Zvyšuje obsah rastlinných bielkovín a škrobu; v krmivách bez obilnín často nahrádza časť mäsa.', 'strukoviny'),
 (r'hrach.*(protein|bielkov|skrob|vlakn|muck|fiber|starch)|hras.*(protein|bielkov|skrob|vlakn|muck)|pea (protein|starch|fib)', 'hrachove-frakcie', 'Hrachová bielkovina / škrob / vláknina', 'strukovina', 'spracovana', 30,
  'Časť hrachu oddelená pri spracovaní. Hrachová bielkovina lacne zvyšuje obsah bielkovín na etikete, škrob slúži ako pojivo. Ak je ich v zložení viac, môžu „rozdeliť“ hrach, aby nebol na prvom mieste.', 'strukoviny'),
 (r'hrach|hras|pea\b|peas\b', 'hrach', 'Hrach / hrášok', 'strukovina', 'pomenovana', 30,
  'Strukovina – lacný zdroj rastlinnej bielkoviny a škrobu. Bežná náhrada obilia aj časti mäsa v krmivách „bez obilnín“; rastlinná bielkovina je pre psa menej hodnotná ako živočíšna.', 'strukoviny'),
 (r'^boby|^strukoviny|sosovk|sosovic|cocka|lentil|cicer|cizrn|chickpea|fazul|fazol|bean|bob\b|lupin|vlcí bob', 'ine-strukoviny', 'Šošovica / cícer / fazuľa', 'strukovina', 'pomenovana', 30,
  'Strukovina – lacný zdroj rastlinnej bielkoviny a škrobu, často náhrada časti mäsa. Rastlinná bielkovina je pre psa menej hodnotná ako živočíšna.', 'strukoviny'),
 # --- zemiaky a škroby ---
 (r'sladk\w* zemiak|sladke zemiank|batat|sweet potato|kukurydz', 'batat', 'Batáty (sladké zemiaky)', 'zelenina_ovocie', 'pomenovana', 92,
  'Kvalitný zdroj sacharidov a vlákniny s pomalším uvoľňovaním cukrov, dobre stráviteľný.', None),
 (r'dextrin|skrob|starch|tapiok|tapioc|maniok|cassava', 'skrob', 'Škrob (zemiakový, tapiokový…)', 'ine', 'spracovana', 55,
  'Čistý škrob – pojivo, ktoré drží granulu pokope, a lacný zdroj energie. Výživovo chudobný.', None),
 (r'zemiak|brambor|potato', 'zemiaky', 'Zemiaky / zemiakové vločky', 'zelenina_ovocie', 'pomenovana', 70,
  'Zdroj energie (škrobu), bežná náhrada obilia v krmivách bez obilnín.', None),
 # --- vláknina ---
 (r'rozpustna vlaknina|prirodna vlaknina|rastlinne vlakn|bavne vlakn|zmes rastlinnych vlakien|fermentovatelna vlaknina|lignocel|celuloz|cellulos|drevit', 'celuloza', 'Celulóza / lignocelulóza', 'vlaknina', 'spracovana', 50,
  'Nerozpustná vláknina (často z dreva). Pomáha pri sýtosti a tvorbe stolice, ale nemá výživovú hodnotu – vo väčšom množstve je to plnivo.', None),
 (r'cukrovk|cukrovar|cukrov\w* (rez|odrez|rizk)|odcukr|repov\w* kusk|repat|beta vulgaris|^(?!.*cerven).*(repn|repne|repy\b|repa\b|cukrov[a]? rep|beet)', 'repna-duzina', 'Repná dužina / repné rezky', 'vlaknina', 'pomenovana', 92,
  'Vláknina z cukrovej repy (cukor je odstránený). Podporuje trávenie a pevnú stolicu.', None),
 (r'pektin|psyl|supky drobnych semien|guarov|psyllium|plantago|skorocel', 'psyllium', 'Psyllium (skorocel)', 'vlaknina', 'pomenovana', 92,
  'Rozpustná vláknina, ktorá reguluje trávenie a stolicu.', None),
 (r'otrub|bran\b', 'otruby', 'Otruby', 'vlaknina', 'pomenovana', 65,
  'Obalové časti zŕn – zdroj vlákniny. Výživovo málo hodnotné.', 'obilniny'),
 # --- prebiotiká, funkčné ---
 (r'macrogard|oligofrukt|topinambur|maslov|soli mastnych kyselin|sol\w* mastn\w* kyselin|fructo|fruktosach|fruktool|fermentacne produkty|chitosan|\bxos\b|xylo.?oligo|\bgos\b|galakto.?oligo|f\.o\.s|butyrat|cakank|cekank|inulin|chicor|frukto.?oligo|fos\b|manan|mannan|mos\b|glukan|oligosachar|prebiot|bunkove steny kvas', 'prebiotika', 'Prebiotiká (čakanka, inulín, FOS, MOS)', 'vlaknina', 'pomenovana', 92,
  'Látky, ktoré slúžia ako potrava pre prospešné črevné baktérie a podporujú zdravé trávenie a imunitu.', None),
 (r'msm|methylsulfonyl|elastin|chondoit|hexaen|^mastne kyseliny|dimethylsulfon|hyaluron|glykozaminoglykan|chondro|petagile|klbovy protektor|gluokzamin|glukozamin|glukosamin|skorapk|skořápk|koryš|korys|glukozam|glukosam|glucosam|chondroit|kolagen|collagen|zelenoust|zelenoš|green.?lipped|msm\b|metylsulfonyl|chrupav|cartilag', 'klby', 'Glukozamín / chondroitín / kolagén', 'prisada', 'pomenovana', 92,
  'Látky prirodzene sa vyskytujúce v chrupavkách. Pridávajú sa na podporu kĺbov.', None),
 (r'cyberlindnera|methylococcus|protein z bakterie|pivovar|brewer|kvasn|drozdi|kvasinky|yeast|saccharomyc', 'kvasnice', 'Kvasnice / pivovarské kvasnice', 'prisada', 'pomenovana', 92,
  'Zdroj vitamínov skupiny B, bielkovín a látok podporujúcich imunitu. Zlepšujú aj chuť.', None),
 (r'inaktivovan\w* bakter|acidophil|deaktivovane bakter|probiot|enterococc|enterokok|faecium|pediococc|streptococc|boulardii|lactobac|bacillus|bifido|postbiot', 'probiotika', 'Probiotiká / postbiotiká', 'prisada', 'pomenovana', 92,
  'Prospešné baktérie (alebo ich produkty) na podporu črevnej mikroflóry.', None),
 (r'yuc|yuk|jucc|mohav|palma mohave|yuka|juka|yuc+a|juk[aoy]|juky', 'yucca', 'Yucca schidigera', 'prisada', 'pomenovana', 92,
  'Výťažok z rastliny yucca – znižuje zápach stolice a podporuje trávenie.', None),
 (r'ascophyllum|spire|spiru|morsk\w* rad|rias|ras[ay]\b|riasy|riasa|kelp|chaluh|spirulin|chlorel|alga|schizochytr|morsk[aá] trav|seaweed', 'riasy', 'Morské riasy / spirulina', 'prisada', 'pomenovana', 92,
  'Prírodný zdroj minerálov, jódu a pri niektorých riasach aj omega-3 mastných kyselín.', None),
 (r'zltk|vajc|vajic|vajec|vejc|egg', 'vajcia', 'Vajcia', 'maso', 'pomenovana', 92,
  'Vysoko stráviteľná živočíšna bielkovina s výbornou biologickou hodnotou.', None),
 (r'mlie[cč]n|mledziv|mliecn\w* protein|kazein|kolostr|colostr|mliek|mlec|syr\b|syrov|srvatk|whey|\bmilk(?! thistle)|cheese|jogurt|tvaroh', 'mliecne', 'Mlieko a mliečne výrobky', 'ine', 'pomenovana', 55,
  'Mliečne zložky zlepšujú chuť. Dospelé psy však laktózu často zle trávia.', None),
 # --- minerály a soli ---
 (r'lieciv\w* (hlin|il)|\buhlie|kremenit|microzeogen|kremen\b|drevene \(?aktivne\)? uhlie|lignosulfat|mineral|nerast', 'mineralne-latky', 'Minerálne látky', 'vitaminy_mineraly', 'nespecifikovana', 75,
  'Zmes minerálov (vápnik, fosfor, sodík…) potrebná pre kompletnú výživu. Bežné, ale bez bližšieho rozpisu.', None),
 (r'chlorid sodn|kuchynsk[aá] sol|\bsol\b|soľ|sodium chlor', 'sol', 'Soľ (chlorid sodný)', 'vitaminy_mineraly', 'pomenovana', 70,
  'Zdroj sodíka. V malom množstve potrebná, vo väčšom zlepšuje chuť a zvyšuje pitie.', None),
 (r'chelat|chlorid vapenat|jojan|monohydrat|pentahydrat|chlorid drasel|uhlicitan vapen|fosforecnan|fosfat|vapnik|kalcium|calcium|draslik|horcik|magnez|oxid horecn|vajecne skrup|vajecn[aá] skrup|egg ?shell|kostn[aá] mucka', 'mineraly-konkretne', 'Konkrétne minerály (vápnik, draslík, fosfor…)', 'vitaminy_mineraly', 'pomenovana', 92,
  'Konkrétne uvedený minerál potrebný na vyváženie výživy.', None),
 (r'arginin|glutamin|lyzin|methionin|betain|pyridoxin|tiamin|riboflavin|pantoth|kolin chlorid|premix|vit\. ?[a-z]|nukleotid|vitamin|taurin|karnitin|carnitin|cholin|biotin|niacin|kyselina listov|pantoten|lysin|metionin|tryptofan|aminokysel', 'vitaminy', 'Vitamíny / aminokyseliny', 'vitaminy_mineraly', 'pomenovana', 90,
  'Doplnené vitamíny alebo aminokyseliny, ktoré zabezpečujú kompletnú výživu.', None),
 (r'^antioxidanty?$|^antioxidacne latky$|^konzervacne latky a antioxid', 'antioxidanty-nespec', 'Antioxidanty (bez uvedenia druhu)', 'prisada', 'nespecifikovana', 50,
  'Látky chrániace tuky pred žltnutím. Nie je uvedené, či ide o prírodné (tokoferoly, rozmarín) alebo syntetické.', None),
 (r'tokoferol|rozmarin.*extrakt|extrakt z rozmar|vytazok z rozmar|rosemary|antioxid|kyselina citron|askorb', 'prirodne-antioxidanty', 'Prírodné antioxidanty (tokoferoly, rozmarín)', 'prisada', 'pomenovana', 90,
  'Prírodné látky, ktoré chránia tuky v granulách pred žltnutím. Lepšia alternatíva syntetických konzervantov.', None),
 # --- oleje a tuky rastlinné ---
 (r'^lan$|lanov|lnen|lnene|linseed|flax|\bkonope\b|konopn|hemp|cannabis|konope siate', 'lan', 'Ľan a konope (semienko, olej, múka)', 'tuk_olej', 'pomenovana', 92,
  'Ľan a konope sú zdrojom omega-3 mastných kyselín (ALA) a vlákniny – podporujú kožu a srsť. Najhodnotnejšie z rastlinných olejov a semien.', None),
 (r'palmov|palm\b|palm oil', 'palmovy-olej', 'Palmový olej', 'tuk_olej', 'pomenovana', 45,
  'Lacný rastlinný tuk s nízkym obsahom esenciálnych mastných kyselín. Pre psa výživovo málo prínosný.', None),
 (r'sojov[yý] olej|soy(bean)? oil', 'sojovy-olej', 'Sójový olej', 'tuk_olej', 'pomenovana', 58,
  'Lacný rastlinný olej s prevahou omega-6 mastných kyselín. Lacnejšia a menej hodnotná náhrada živočíšnych a rybích tukov.', None),
 (r'bodliak|thistle oil|slnecnic|slunecnic|sunflower|repkov[aá] drvin|kukuricn[yý] olej|svetlicov|safflower', 'rastlinne-oleje-lacne', 'Slnečnicový a podobné oleje', 'tuk_olej', 'pomenovana', 58,
  'Lacné rastlinné oleje s veľkou prevahou omega-6 a takmer bez omega-3 mastných kyselín (slnečnicový, kukuričný, svetlicový). Pre psa výrazne menej hodnotné ako živočíšne tuky alebo ľanový a konopný olej.', None),
 (r'repkov[yý] olej|rapeseed oil|canola|brutnak|borage|kameli|koprovy olej|hubovy olej|triglycerid|\bmct\b|kokos|coconut|olivov|olive|pupalk|borak|chia|tekvicov[eé] semi|semienk', 'rastlinne-oleje-semena', 'Ostatné rastlinné oleje a semená (repkový, olivový, kokosový…)', 'tuk_olej', 'pomenovana', 78,
  'Konkrétne pomenovaný rastlinný olej alebo semeno – zdroj energie a mastných kyselín. Hodnotnejší ako slnečnicový, menej ako ľan a konope.', None),
 (r'zmes\w* (rastlinn\w* )?olej|studenolisovana zmes|frakcie rastlinn|izolat z rastlinnych tukov|rastlinn[yý] olej|rastlinne oleje|rastlinny tuk|rastlinne tuky|vegetable oil', 'rastlinny-olej-nespec', 'Rastlinný olej (bez uvedenia zdroja)', 'tuk_olej', 'nespecifikovana', 40,
  'Rastlinný olej bez uvedenia, z akej rastliny je. Nevieme posúdiť jeho kvalitu ani pomer mastných kyselín.', None),
 # --- zelenina, ovocie, bylinky ---
 (r'paprik|^pyre$|pyre \(|listy z cervenej|turin|cervene rep|mrkev|articok|artycok|karotk|\bdyn[aey]|maslova dyna|okruhlic|listy cervenej repy|klick|klicky|sprout|pastyniak|pastynak|pastrnak|pastinak|parsnip|okurk|uhork|cucumber|cerven[a]? rep|mrkv|tekvic|dyne|dýn|pumpkin|carrot|spenat|spinach|brokol|kapust|kel\b|cuket|zucchin|petrzl|parsley|zeler|celer|cvikl|repa cerven|paradajk|rajc|tomat|hrasok zelen|zelenin|vegetab|pastrnak|pastinak|cibul|fenikel|fenykl|artici|spargl|pazitk|redkev|salat|pazit|batat', 'zelenina', 'Zelenina', 'zelenina_ovocie', 'pomenovana', 90,
  'Zelenina dodáva vlákninu, vitamíny a antioxidanty. Zvyčajne je jej v granulách malé množstvo.', None),
 (r'baobab|kustovnic|goji|klikv|morus|pomeranc|melon|cantaloup|borovk|vaccinium|rohovnik|carob|sipek|sipk|kiwi|papaj|muchovnik|serviceberr|svestk|merun|jablk|jablc|jablec|apple|hrus|pear|brusnic|cranberr|cucoried|boruvk|blueberr|malin|raspberr|jahod|strawb|rakytn|sea ?buckthorn|sipk|rose ?hip|baz|elderb|aron|ostruzin|cerni|banan|ovoc|fruit|citrus|pomaran|grep|granat|goji|acerol|ribezl|ribez|visn|ceresn|slivk|marhul|mango|papay|ananas|datl', 'ovocie', 'Ovocie a bobuľoviny', 'zelenina_ovocie', 'pomenovana', 90,
  'Ovocie a bobuľoviny sú zdrojom vitamínov a antioxidantov. V granulách býva v malom množstve.', None),
 (r'lubovnik|prhlav|jalov|borievk|diabolsk|harpagoph|\bbriz|kopriv|hermanek|^plody$|pieporn|\bmaty\b|cannabis|phyllant|kevanell|semenovk|piskavic|polyfenol|axamiet|imunoglobulin|zensen|slez|vres|chmel|urtica|carlina|mesacnik|mesick|kukrkum|aksamit|indick\w* ruz|opuntia|garcinia|aronia|rastlinne extrakty|susene mlete rastliny|produkty spracovania rastlin|produkty ziskane spracovanim rastlin|plody \[|rumancek|eugenia|syzygium|pupav|grecke seno|majoran|tagetes|petrzel\b|rumanc|gastan|repik|materin|dobromysel|srdcovnik|leonurus|motherwort|ligurcek|lovage|patrzel|kopr\b|kopor|dill|piskavic|senovk|fenugreek|fenikl|fenykl|pampelisk|boswell|lespedez|list brez|brezov|birch|indick[aa] ruz|ruzov[eaý] kvet|konope siate|gastanov|kastan|rozmaryn|korian|grifola|tanin|rozmarin|tymian|kurkum|turmeric|zazvor|ginger|petrzlen|bazalk|oregan|harmanc|kamil|camomil|chamomil|medovk|mata|mint|zihlav|nettle|pestrec|silymar|milk thistle|lopuch|burdock|pupava|dandelion|levand|lavend|ibis|marshmallow|alfalfa|lucern|bylin|herb|koren|root|klincek|clove|skorica|cinnamon|cesnak|garlic|kmin|anyz|horc|imel|rebrick|cernic|zemezl|echinac|ginkgo|ginseng|sedmokr|nechtik|marigold|ostruzin|zihlav|reishi|shiitake|hliv|huby|mushroom', 'bylinky', 'Bylinky a koreniny', 'prisada', 'pomenovana', 92,
  'Kvalitné prírodné suroviny pridávané v malom množstve na podporu trávenia, imunity alebo chuti.', None),
]

JUNK = re.compile(r'^(\d+([.,]\d+)? ?kg\b|\)|zlozky$|prirodne prisady|zlozenie|slozeni|= ?prirodn|prirodne zlozky|vlhkost|popol|hrub[ya] (popol|vlaknina|tuk|protein)|dostupne balenia|kompletne krmivo|dopln?kove krmivo|susene$|cerstve$|pridavne|technologick|nutricne|analyticke|obsah|metabolizovatel|energia|semena$|semienka$|.*(pridat do kosika|cely popis|platcovia dph|\bkcal\b|\bmj\b|g ?/ ?denne|denna davka|kg telesnej)|(ktor[aeyiuo]\w*|ze|aby|ako|cim|vdaka|pre|podpor\w*|pomaha\w*|je|ale|a to|co|tak|takze|toto|tohto|krmiv[ao]|receptur\w*|novinka|nov[aey] receptur\w*|star[aeyj]\w* receptur\w*|nove|vyhody|povod\w*|zdroj\w* (bielkovin|sacharidov|proteinov|tukov)|l\.i\.p|lahko stravitel\w*|vysoko stravitel\w*|dobre stravitel\w*|velmi dobre|obzvlast|analyza|deklarovane|akostne|znaky|hrube? (oleje|tuky)|tuky? ?:? ?(min\.)? ?\d|tuk ?\d|bielkovin\w* ?:? ?\d|proteiny \d|popel|n-latky|dusikate latky|susina min|lyzin min|metlomin|ca min|p min|na min|me \(|metaboli\w*|\d+ ?[-] ?\d+|\d+ \d+|\d+ ?mesiac\w*|vaha|hmotnost|aditiva|pridane latky|pridatne|pridavane|prisady|zusatzstoffe|senzoricke|vybran[ae] aditiva|kompletne specifikacie|typick\w* (zlozenie|pomer)|vyrobene v|vyrobok obsahuje|dostupne|ekonomicke|zasoba|granule balime|na stiahnutie|komentare|objavte|poteste|odporucane mnozstvo|krmny navod|sposob pouzitia|happy dog|royal canin|perfect fit|concept for life|brit care|rocco|dogex|suche krmivo|adult\b|puppy\b|junior\b|senior\b|bez obilnin|bez gmo|bez uviazania|bezlepkove|receptura|nizka uhlikova|holisticky|starostlivo|vyvinute|veterinari|vsetky ingrediencie|suroviny pochadzaju|od lokalnych|prirodne suroviny|prirodny digestiv|prirodny konzervacny|jednoduche zlozenie|s klbovou|klbova vyziva|ochrana klbov|kastrovane|lesklu|pevn\w* stolic|pokozka|imunit\w*|zdrav\w*|dieteticke granule|spracovane profesionalnym|setrne|unikatna|optimaln\w*|idealne|specialn\w*|100 ?%|=|\d+ % proteinov|\d+ g\b|cerstva$|suchy$|suseny$|hneda$|latky$|komplex$|technicke$|olej$|tuk$|mono-$|inaktivovan[ay]$|hydrolyzovane$|zivinu$|zeleza$|zinku$|oci$|zubov$|slach$|sliach$|pastier$|papagaj$|laktacie$|narodenia$)(?=\W|$))')
JUNK2 = (r'^(?:[\d\s.,-]*\d[\d\s.,-]*(g|kg|mesiac\w*|hod\w*)?[\d\s.,-]*$|(do|od) \d+ ?(kg|hod)|\d+ x \d+|.*(udrzateln|absorbuje|granulk|napr\.|vychov|trening|podstielk|vonkajsieho|potreby tela|chut do jedla|stravitelnemu produktu|dobytok|zatravnen\w* vybeh|moznostou vybehu|vybeh pod holym|vegetacn|crevnej flory|krv (ani|alebo)|gen\w*.?manipul|fyziolog|fyzick|pohybliv|prospievaj|detox|antistres|relaxac|vhodn[eay]|plemen|kozu a imunit|upokoj|vytrvalost|kondici|zapch|klbov a sl\w*ach|pevn\w* stolic|protizapal|nadu|pxm|aktivita|alergick|veterinarn|kazde susto|srst|leskl|prirodnost|vyzivov|vstrebav|menej trav|ide o |chronick|chronicky|podnikov|prichut|zaistuje|poskytuj|funkciu mozgu|preto|vyrastie|odstav|steniac|vazov|preco je|ziadn\w* umel|ziadna umel|umele prisady|davk|pamlsk|pitnej vod|novym adult|happy dog|pejsk|uvedene|niektore zlozky|novej receptur|upravte|znizen\w* obsah|pacient|napomaha|predchadza|znizuje|starostlivost o zuby|stravitelnost|stravitelne zlozenie|vyvazen|tukov a bielkovin|biologickou hodnotou|podporujuc\w* travenie|upokojuje travenie|traviace (latky|problem)|tazkost|rakusk|nemeck|tablet|pusobi antioxidacn|v baleni|podpora )\w*|\W*\d?\s*(vysoko stravitelne |purifikovane |cistene |hlavne )?zdroje? (bielkovin|sacharidov)$|prirodn[aeyo]( chut)?$|prirodne$|sekacik\w*|semenne chloridy$|srot$|trav\w* (tuk|latky)$|podrobna analyza|tuky? ?:$|tuky min\.?$|proteiny$|bielkoviny$|zbavene cukru$|bielkoviny zo susen(ych|yc)$|susena biel|susena$|sus$|hydro\W*$|extrudovan\w*$|produkty$|hruby popel)(?=\W|$)')
JUNK = re.compile(JUNK.pattern + '|' + JUNK2 + r'|^(neobsahuj\w*|ani|bez) ')
EXTRA = [
 (r'cibul|\bpor\b|porek|porik|\bleek', 'cibula-por', 'Cibuľa / pór', 'zelenina_ovocie', 'pomenovana', 20,
  'Cibuľa a pór obsahujú látky, ktoré poškodzujú červené krvinky psa. Do krmiva pre psov nepatria.', None),
 (r'hrozn', 'hrozno', 'Hrozno, výlisky alebo extrakt z hrozna', 'zelenina_ovocie', 'spracovana', 50,
  'Hrozno je pre psov toxické. Extrakt zo semien sa používa ako antioxidant v malom množstve; bezpečnosť výliskov nie je istá.', None),
 (r'plazmatick|hemoglobin|krvn\w* muck|krvna|^krv$', 'krvne-produkty', 'Krvné produkty (plazma, hemoglobín)', 'zivocisny_vedlajsi_produkt', 'spracovana', 40,
  'Bielkoviny z krvi bitúnkových zvierat. Lacný zdroj bielkovín a železa; nie je to mäso.', None),
 (r'kost[ií]?\b|kosti\b|kostn\w* (muck|mlet)|mlete kosti', 'kosti', 'Mleté kosti', 'zivocisny_vedlajsi_produkt', 'spracovana', 60,
  'Mleté kosti – prírodný zdroj vápnika a fosforu. Vedľajší produkt, nie mäso.', None),
 (r'^srdce|^pluca|^zaludok|bachor|drsk|vazivov', 'vnutornosti-nespec', 'Vnútornosti (bez uvedenia zvieraťa)', 'zivocisny_vedlajsi_produkt', 'spracovana', 65,
  'Vnútornosti (srdce, pľúca, žalúdok, bachor) sú výživné, ale nie je uvedené, z akého zvieraťa.', None),
 (r'mono- a diglycerid|monoglycerid|di- a triglycerid|lipaz', 'emulgatory', 'Emulgátory / enzýmy', 'prisada', 'spracovana', 60,
  'Technologická látka, ktorá spája tuk s ostatnými zložkami alebo pomáha tráveniu tukov. Výživovo bezvýznamná.', None),
 (r'hydrolyz.*pecen|^pecen|^pecene|hydrolyzovane pecene', 'pecen-nespecifikovana', 'Pečeň (bez uvedenia zvieraťa)', 'zivocisny_vedlajsi_produkt', 'spracovana', 65,
  'Pečeň bez uvedenia zvieraťa – výživovo hodnotná a chutná, ale nevieme, z akého zvieraťa pochádza.', None),
 (r'rastlinn\w* protein|rostlinn\w* bilkovin|rastlinn\w* bielkovin|extrakt\w* rastlinn|bielkovinov[yý] (izolat|extrakt)|rastlinny protein|rastlinne proteiny', 'rastlinna-bielkovina-nespec', 'Rastlinná bielkovina (bez uvedenia zdroja)', 'ine', 'nespecifikovana', 25,
  'Bielkovina z rastlín bez uvedenia, z akých. Lacne zvyšuje obsah bielkovín na etikete; pre psa je menej hodnotná ako živočíšna.', None),
 (r'autolyzat', 'autolyzat', 'Autolyzát (bez uvedenia zdroja)', 'prisada', 'nespecifikovana', 45,
  'Produkt samovoľného rozkladu bielkovín (napr. kvasníc alebo mäsa), slúži na zlepšenie chuti. Zdroj nie je uvedený.', None),
 (r'kostn\w* tuk|skvark|lojov|sadlo', 'tuk-zvysky', 'Kostný tuk / škvarky (bez uvedenia zvieraťa)', 'tuk_olej', 'nespecifikovana', 35,
  'Tuk získaný zo zvyškov (kosti, škvarky) bez uvedenia zvieraťa. Zdroj energie a chuti, ale nízkej a neoveriteľnej kvality.', None),
 (r'glycerin|glycerol|sorbitol|zelatin|gelatin', 'glycerin', 'Glycerín / sorbitol', 'prisada', 'spracovana', 55,
  'Látka udržiavajúca vlhkosť a mäkkosť granúl. Pre výživu psa nemá význam.', None),
 (r'lecitin|lecithin', 'lecitin', 'Lecitín', 'prisada', 'pomenovana', 92,
  'Prírodný emulgátor (zvyčajne zo sóje alebo slnečnice), zdroj fosfolipidov.', None),
 (r'fulvo|fulvov|klinoptilol|zeolit|bentonit|\brasel|humin|humac|montmorillon|kremelin|diatom', 'ilove-mineraly', 'Íly a ílové minerály (zeolit, rašelina, humínové látky)', 'vitaminy_mineraly', 'pomenovana', 92,
  'Prírodné látky, ktoré viažu toxíny a pomáhajú pri trávení a pevnej stolici.', None),
 (r'skrupin|^vlaknin|rastlinn[aá] vlaknin|^vlaknina|psylli|cukrovarsk[eé] rezk', 'vlaknina-rastlinna', 'Rastlinná vláknina', 'vlaknina', 'nespecifikovana', 90,
  'Vláknina je pre trávenie dôležitá – podporuje črevá a pocit sýtosti. Nie je však uvedené, z akej rastliny je.', None),
 (r'caj|green tea|aloe|aksamiet|anyz|aniz|salvi|salvej|sipok|kvaka|kvak|hrebicek|rasc|zeruch|karob|carob|svatojanskeho|citron|limet', 'bylinky2', 'Bylinky, čaj a rastlinné extrakty', 'prisada', 'pomenovana', 92,
  'Bylinky a rastlinné extrakty pridané v malom množstve pre chuť alebo podporu trávenia a imunity.', None),
 (r'lesne plody|lesne bobul|brusink|bobul', 'ovocie2', 'Lesné plody a bobuľoviny', 'zelenina_ovocie', 'pomenovana', 90,
  'Bobuľoviny sú zdrojom vitamínov a antioxidantov. V granulách býva v malom množstve.', None),
 (r'^e\d+(\s+e\d+)*$|^bezvod|medcu|fosfor|zelezo|zinok|med\b|mangan|jod|selen|uhlicitan|draslik|sodik|horcik|vapnik|sirany?|oxid', 'mineraly-konkretne', 'Konkrétne minerály (vápnik, draslík, fosfor…)', 'vitaminy_mineraly', 'pomenovana', 92,
  'Konkrétne uvedený minerál potrebný na vyváženie výživy.', None),
 (r'chondroprotekt|omega|\bdha\b|\bepa\b', 'klby', 'Glukozamín / chondroitín / kolagén', 'prisada', 'pomenovana', 92,
  'Látky na podporu kĺbov, srsti a kože pridávané do krmiva.', None),
 (r'kvasinkov|kvasnicov|^inaktivovane$', 'kvasnice', 'Kvasnice / pivovarské kvasnice', 'prisada', 'pomenovana', 92,
  'Zdroj vitamínov skupiny B, bielkovín a látok podporujúcich imunitu. Zlepšujú aj chuť.', None),
]

# Slovenské tvary pre názvy: prídavné meno (stredný, ženský, mužský rod) alebo podstatné meno.
ANIMAL_FORMS = {
    'kuracie': ['adj', 'kuracie', 'kuracia', 'kurací'], 'morčacie': ['adj', 'morčacie', 'morčacia', 'morčací'],
    'kačacie': ['adj', 'kačacie', 'kačacia', 'kačací'], 'husacie': ['adj', 'husacie', 'husacia', 'husací'],
    'jahňacie': ['adj', 'jahňacie', 'jahňacia', 'jahňací'], 'hovädzie': ['adj', 'hovädzie', 'hovädzia', 'hovädzí'],
    'bravčové': ['adj', 'bravčové', 'bravčová', 'bravčový'], 'králičie': ['adj', 'králičie', 'králičia', 'králičí'],
    'bažantie': ['adj', 'bažantie', 'bažantia', 'bažantí'], 'kozie': ['adj', 'kozie', 'kozia', 'kozí'],
    'konské': ['adj', 'konské', 'konská', 'konský'], 'prepeličie': ['adj', 'prepeličie', 'prepeličia', 'prepeličí'],
    'pštrosie': ['adj', 'pštrosie', 'pštrosia', 'pštrosí'], 'zverina': ['adj', 'zverinové', 'zverinová', 'zverinový'],
    'losos': ['fish', 'Losos'], 'sleď': ['fish', 'Sleď'], 'treska': ['fish', 'Treska'], 'tuniak': ['fish', 'Tuniak'],
    'sardinky': ['fish', 'Sardinky a ančovičky'], 'makrela': ['fish', 'Makrela'], 'platesa': ['fish', 'Platesa'],
    'kapor': ['fish', 'Kapor'], 'pstruh': ['fish', 'Pstruh'], 'biela morská ryba': ['fish', 'Biela morská ryba'],
    'sladkovodná alebo morská ryba': ['fish', 'Iná pomenovaná ryba (šťuka, zubáč, sardela…)'],
    'morské plody': ['fish', 'Morské plody (krevety, kril, kôrovce)'],
    'hmyz': ['noun', 'Hmyz s uvedeným druhom'], 'nešpecifikovaný hmyz': ['noun', 'Hmyz bez uvedenia druhu'],
}
INSECT_EXPL = {
    'hmyz': 'Hmyz s uvedeným druhom (napr. larvy čiernej vojakovej muchy, múčne červy) – kvalitný a dobre stráviteľný zdroj živočíšnych bielkovín, vhodný aj pri alergii na bežné druhy mäsa.',
    'nešpecifikovaný hmyz': 'Hmyz ako zdroj živočíšnych bielkovín.',
}
INSECT_FORMS = {'maso': '{n}', 'cerstve': '{n}, čerstvý', 'susene': '{n}, sušený', 'vnutor': '{n}',
                'hydrolyz': '{n} – hydrolyzovaná bielkovina', 'bielkov': '{n} – sušená bielkovina (proteín)', 'muck': '{n} – múčka',
                'tuk': '{n} – tuk', 'vyvar': '{n} – vývar'}
NOUN_FORMS = {'maso': '{n}', 'cerstve': '{n} – čerstvé mäso', 'susene': '{n} – sušené mäso', 'vnutor': '{n} – vnútornosti',
              'hydrolyz': '{n} – hydrolyzovaná bielkovina', 'bielkov': '{n} – sušená bielkovina (proteín)', 'muck': '{n} – múčka',
              'tuk': '{n} – tuk / olej', 'vyvar': '{n} – vývar'}
ADJ_FORMS = {'maso': '{a} mäso', 'cerstve': '{a} mäso (čerstvé)', 'susene': '{a} mäso (sušené)', 'vnutor': '{a} vnútornosti',
             'hydrolyz': 'hydrolyzovaná {af} bielkovina', 'bielkov': '{af} bielkovina (sušená)', 'muck': '{af} múčka',
             'tuk': '{am} tuk', 'vyvar': '{am} vývar'}
MEAT_EXPL = {
    'cerstve': 'Čerstvé mäso z konkrétne pomenovaného zvieraťa – kvalitný zdroj živočíšnych bielkovín. Čerstvé mäso obsahuje asi 70 % vody, takže po vysušení ho v granule zostane podstatne menej, než ukazuje percento na obale.',
    'susene': 'Sušené (dehydrované) mäso z konkrétne pomenovaného zvieraťa – koncentrovaný zdroj živočíšnych bielkovín. Percento na obale tu zodpovedá skutočnému podielu v granule lepšie ako pri čerstvom mäse.',
    'maso': 'Mäso z konkrétne pomenovaného zvieraťa – kvalitný zdroj živočíšnych bielkovín.',
    'vnutor': 'Vnútornosti (pečeň, srdce, žalúdky…) z pomenovaného zvieraťa – výživovo veľmi hodnotné, prirodzene bohaté na vitamíny a minerály.',
    'hydrolyz': 'Bielkovina z vedľajších živočíšnych produktov rozložená na menšie časti. Je vysoko spracovaná a používa sa najmä na chuť; z obalu sa nedá zistiť, z ktorých častí zvieraťa je.',
    'bielkov': 'Spracovaná živočíšna bielkovina (zahriata, vysušená a pomletá). Podľa práva EÚ patrí do rovnakej kategórie ako múčka a z obalu sa nedá zistiť, z ktorých častí zvieraťa je.',
    'muck': 'Pomleté vedľajšie produkty z bitúnkov (môžu obsahovať kosti, kožu, chrupavky). Z obalu sa nedá zistiť, z ktorých častí zvieraťa je; bielkoviny sú horšie stráviteľné ako z mäsa.',
    'tuk': 'Tuk z pomenovaného zvieraťa – kvalitný zdroj energie a mastných kyselín.',
    'vyvar': 'Vývar alebo omáčka z pomenovaného zvieraťa – kvalitná surovina, ktorá zlepšuje chuť a dodáva vlhkosť.',
}
FISH_OIL_EXPL = 'Olej z pomenovanej ryby alebo morských živočíchov – kvalitný zdroj omega-3 mastných kyselín (EPA, DHA) pre kožu, srsť a kĺby.'

def cap1(x):
    return x[:1].upper() + x[1:]

def meat_name(animal, form):
    f = ANIMAL_FORMS[animal]
    if f[0] == 'adj':
        return cap1(ADJ_FORMS[form].format(a=f[1], af=f[2], am=f[3]))
    return (INSECT_FORMS if f[0] == 'noun' else NOUN_FORMS)[form].format(n=f[1])

def explain_meat(animal, form):
    if form == 'tuk' and ANIMAL_FORMS[animal][0] == 'fish':
        return FISH_OIL_EXPL
    if ANIMAL_FORMS[animal][0] == 'noun' and form in ('maso', 'cerstve', 'susene', 'vnutor'):
        return INSECT_EXPL[animal]
    return MEAT_EXPL[form]

GENERIC_FORMS = {'hydina': ['hydinové', 'hydinová', 'hydinový'], 'ryba': ['rybie', 'rybia', 'rybí']}
GEN_FORMS = {'maso': '{a} mäso', 'cerstve': '{a} mäso, čerstvé', 'susene': '{a} mäso, sušené', 'vnutor': '{a} vnútornosti',
             'hydrolyz': 'hydrolyzovaná {af} bielkovina', 'bielkov': '{af} bielkovina, sušená', 'muck': '{af} múčka',
             'tuk': '{am} tuk / olej', 'vyvar': '{am} vývar'}

def generic_name(kind, form):
    a, af, am = GENERIC_FORMS[kind]
    return cap1(GEN_FORMS[form].format(a=a, af=af, am=am)) + ' (bez uvedenia druhu)'

MILK = r'kolostr|colostr|mlie?k|mlek|\bmilk(?! thistle)|\bsyr|jogurt|tvaroh|srvatk|kazein'
MUSSEL = r'musl|slavk|perna|zelenoust|green.?lipped'
BONES = r'^(mlet\w* |susen\w* )?(\w+ )?kost[iy]?\b'
MEAT_SCORES = {'cerstve': 100, 'susene': 100, 'maso': 100, 'vnutor': 97, 'hydrolyz': 30, 'bielkov': 30, 'muck': 30, 'tuk': 92, 'vyvar': 92}
FAT_FISH = {}
# výnimky pre konkrétne zviera (o farbu nižšie)
ANIMAL_SCORES = {
    'kuracie': {'cerstve': 78, 'susene': 78, 'maso': 78, 'vnutor': 78, 'hydrolyz': 25, 'bielkov': 25, 'muck': 25, 'tuk': 58, 'vyvar': 58},
    'nešpecifikovaný hmyz': {'cerstve': 58, 'susene': 58, 'maso': 58, 'vnutor': 58, 'tuk': 58, 'vyvar': 58},
}
ANIMAL_NOTES = {
    'kuracie': ' Kuracie hodnotíme o stupeň nižšie: patrí medzi najčastejšie potravinové alergény u psov a väčšinou pochádza z intenzívneho chovu.',
    'nešpecifikovaný hmyz': ' Nie je uvedené, z akého druhu hmyzu je – nevieme posúdiť jeho kvalitu ani vhodnosť pri alergii.',
}
INSECT_SPECIES = r'mucn\w* cerv|cervy|cvrc|larv|hermetia|mucha|branivk|vojak|tenebrio|acheta|kobylk|sarancat'
POULTRY_SCORES = {'tuk': 50, 'muck': 25, 'hydrolyz': 25, 'bielkov': 25, 'vyvar': 50, '*': 70}
FISH_SCORES = {'tuk': 78, 'muck': 25, 'hydrolyz': 25, 'bielkov': 25, '*': 78}
# zložky, ktoré sa musia rozpoznať skôr ako zviera alebo pečivo
PRE = [
 (r'vaj\w* skrup|egg ?shell', 'mineraly-konkretne', 'Konkrétne minerály (vápnik, draslík, fosfor…)', 'vitaminy_mineraly', 'pomenovana', 92,
  'Konkrétne uvedený minerál potrebný na vyváženie výživy.', None),
 (r'gastan|pagast|kastan', 'bylinky', 'Bylinky a koreniny', 'prisada', 'pomenovana', 92,
  'Kvalitné prírodné suroviny pridávané v malom množstve na podporu trávenia, imunity alebo chuti.', None),
 (r'kolagen|collagen', 'klby', 'Glukozamín / chondroitín / kolagén', 'prisada', 'pomenovana', 92,
  'Látky prirodzene sa vyskytujúce v chrupavkách. Pridávajú sa na podporu kĺbov.', None),
 (r'skvark', 'tuk-zvysky', 'Kostný tuk / škvarky', 'tuk_olej', 'nespecifikovana', 35,
  'Tuk a zvyšky získané vyškvarením (kosti, škvarky). Lacný vedľajší produkt nízkej kvality.', None),
 (r'(kurac\w*|slepac\w*|prepelic\w*|kacac\w*) vaj', 'vajcia', 'Vajcia', 'maso', 'pomenovana', 92,
  'Vysoko stráviteľná živočíšna bielkovina s výbornou biologickou hodnotou.', None),
 (r'svatojansk|karob|carob|rohovnik', 'karob', 'Svätojánsky chlieb (karob)', 'vlaknina', 'pomenovana', 92,
  'Plody rohovníka (karob) – rastlina, prírodný zdroj vlákniny. Používa sa aj ako náhrada kakaa.', None),
 (r'jelen\w* loj', 'jeleni-loj', 'Jelení loj', 'tuk_olej', 'pomenovana', 92,
  'Tuk z jeleňa – pomenovaný kvalitný živočíšny tuk, zdroj energie a mastných kyselín.', None),
]

def form_of(t):
    if re.search(r'\btuk|olej|oil|\bfat|loj\b|sadl|mast\b|masti\b|lard', t): return 'tuk'
    if re.search(r'hydrolyz', t): return 'hydrolyz'
    if re.search(r'muck|moucka|meal', t) and not re.search(r'susen', t): return 'muck'
    if re.search(r'bielkovin|protein|proteín|bilkovin', t): return 'bielkov'
    if re.search(r'pecen(?!(a|y|ou)\b)|jater|jatr|srdc|zaludk|zaludok|ladvin|oblick|kidney|droby|vnutor|liver|heart|gizzard|tripe|bachor|pluc|slezin|krk[yu]|chrupav', t): return 'vnutor'
    if re.search(r'vyvar|omack|broth|stock|gravy|bujon', t): return 'vyvar'
    if re.search(r'cerstv|fresh|surov|mrazen|chlazen|vykost|deboned|raw', t): return 'cerstve'
    if re.search(r'susen|dehydr|dried|vysus', t): return 'susene'
    return 'maso'

def classify(raw):
    """Vráti dict: key, name, category, classification, score, color, explanation, sensitivity."""
    r = _classify(raw)
    # neznáma zložka so zátvorkou: skús ešte raz aj s obsahom zátvorky,
    # napr. „olej a tuky (slnečnicový olej, bravčový tuk)“, „mrazom sušená pečeň (jahňacia)“
    if r is not None and r['key'] is None and re.search(r'[(\[]', raw):
        r2 = _classify(re.sub(r'[()\[\]]', ' ', raw))
        if r2 is not None and r2['key'] is not None:
            return r2
    return r

def _classify(raw):
    raw = re.sub(r'(?i)\bm[eě]ď', 'medcu', raw)   # meď (Cu) nie je med (cukor)
    t = deacc(re.sub(r'\([^)]*\)|\[[^\]]*\]', '', raw)).strip(' .,:;*')
    t = re.sub(r'\d+([.,]\d+)?\s*(%|mg/kg|g/kg|mg|iu|ie|m\.j\.)', '', t).strip()
    t = re.split(r'\s*(?:\.\.\.|…)\s*', t)[0].strip()   # orezaný text z e-shopu („… celý popis“)
    head, sep, tail = t.partition(' - ')
    if sep and ' ' in tail.strip() and JUNK.search(tail.strip()):   # „JUKA - znižuje zápach…“: reklamný dovetok za pomlčkou
        t = head.strip()
    if not t or JUNK.search(t) or len(t) < 3:
        return None
    # 1) nešpecifikované / umelé majú prednosť
    for rx, key, name, cat, cls, sc, expl, sens in D[:12]:
        if re.search(rx, t):
            return dict(key=key, name=name, category=cat, classification=cls, score=sc, color=color(sc), explanation=expl, sensitivity=sens)
    # 1x) zložky, ktoré by sa inak zamenili (svätojánsky chlieb ≠ pečivo, jelení loj)
    for rx, key, name, cat, cls, sc, expl, sens in PRE:
        if re.search(rx, t):
            return dict(key=key, name=name, category=cat, classification=cls, score=sc, color=color(sc), explanation=expl, sensitivity=sens)
    # 1a) mliečne výrobky (aj kozie/ovčie mlieko) nie sú mäso
    if re.search(MILK, t) and not re.search(r'mas[oa]|maso', t):
        for rx, key, name, cat, cls, sc, expl, sens in D:
            if key == 'mliecne':
                return dict(key=key, name=name, category=cat, classification=cls, score=sc, color=color(sc), explanation=expl, sensitivity=sens)
    # 1b) zelenoústa mušľa = doplnok na kĺby, nie mäso
    if re.search(MUSSEL, t):
        for rx, key, name, cat, cls, sc, expl, sens in D:
            if key == 'klby':
                return dict(key=key, name=name, category=cat, classification=cls, score=sc, color=color(sc), explanation=expl, sensitivity=sens)
    # 1c) mleté kosti (aj „kosti z diviny“) nie sú mäso
    if re.search(BONES, t):
        for rx, key, name, cat, cls, sc, expl, sens in EXTRA:
            if key == 'kosti':
                return dict(key=key, name=name, category=cat, classification=cls, score=sc, color=color(sc), explanation=expl, sensitivity=sens)
    # 2) pomenované zviera
    animal, allerg = animal_of(t)
    is_fishy = re.search(FISH_GENERIC, t)
    if animal or re.search(POULTRY_GENERIC, t) or is_fishy or re.search(MEAT_GENERIC, t):
        f = form_of(t)
        if animal:
            if animal == 'nešpecifikovaný hmyz' and re.search(INSECT_SPECIES, deacc(raw)):
                animal = 'hmyz'          # druh je uvedený v zátvorke, napr. „hmyz (larvy čiernej vojakovej muchy)“
            sc = ANIMAL_SCORES.get(animal, {}).get(f, MEAT_SCORES[f])
            cat = 'tuk_olej' if f == 'tuk' else 'maso'
            cls = 'pomenovana' if f in ('cerstve', 'susene', 'maso', 'vnutor', 'tuk', 'vyvar') else 'spracovana'
            sens = 'kuracie' if allerg else None
            key = f'{deacc(animal).replace(" ", "-")}-{f}'
            name = meat_name(animal, f)
            expl = explain_meat(animal, f)
            expl += ANIMAL_NOTES.get(animal, '')
            return dict(key=key, name=name, category=cat, classification=cls, score=sc, color=color(sc), explanation=expl, sensitivity=sens)
        # čiastočne pomenované: hydina / ryby všeobecne
        if re.search(POULTRY_GENERIC, t):
            sc = POULTRY_SCORES.get(f, POULTRY_SCORES['*'])
            return dict(key=f'hydina-{f}', name=generic_name('hydina', f), category='tuk_olej' if f == 'tuk' else 'maso', classification='spracovana', score=sc, color=color(sc),
                        explanation='Hydina bez uvedenia druhu (kura, morka, kačica…). Je to živočíšny zdroj, ale presné zviera nevieme – pri alergii na kuracie to nie je možné vylúčiť.', sensitivity='kuracie')
        if is_fishy:
            sc = FISH_SCORES.get(f, FISH_SCORES['*'])
            return dict(key=f'ryba-{f}', name=generic_name('ryba', f), category='tuk_olej' if f == 'tuk' else 'maso', classification='spracovana', score=sc, color=color(sc),
                        explanation='Ryba bez uvedenia druhu. Je to živočíšny zdroj (pri oleji aj omega-3 mastných kyselín), ale nevieme, aké ryby to sú.', sensitivity=None)
        return dict(key='maso-nespecifikovane', name='Mäso bez uvedenia zvieraťa', category='zivocisny_vedlajsi_produkt', classification='nespecifikovana', score=20, color=color(20),
                    explanation='Mäso bez uvedenia, z akého zvieraťa pochádza. Pri alergii sa nedá overiť a nie je jasná ani kvalita surovín.', sensitivity=None)
    # 3) ostatné zložky zo slovníka
    for rx, key, name, cat, cls, sc, expl, sens in EXTRA[:4] + D[12:] + EXTRA[4:]:
        if re.search(rx, t):
            return dict(key=key, name=name, category=cat, classification=cls, score=sc, color=color(sc), explanation=expl, sensitivity=sens)
    return dict(key=None, name=None, category=None, classification=None, score=None, color='seda',
                explanation='Túto zložku zatiaľ nemáme v databáze. Nehodnotíme ju a doplníme ju.', sensitivity=None)
