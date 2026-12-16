import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Ochrana osobných údajov' };

// Text čaká na kontrolu právnikom.
const OPERATOR = {
  name: 'Spark Link, s. r. o.',
  address: 'Lermontovova 911/3, 811 05 Bratislava – mestská časť Staré Mesto',
  ico: '55615597',
  dic: '2122032979',
  contact: 'info@granula.sk',
};

export default function PrivacyPage() {
  return (
    <article className="card prose">
      <h1>Ochrana <span className="hl">osobných údajov</span></h1>
      <p>
        Prevádzkovateľ porovnávača (značka Granula): <strong>{OPERATOR.name}</strong>, {OPERATOR.address},
        IČO {OPERATOR.ico}, DIČ {OPERATOR.dic}. Kontakt: <a href={`mailto:${OPERATOR.contact}`}>{OPERATOR.contact}</a>.
      </p>

      <h2>Aké údaje spracúvame a prečo</h2>
      <ul>
        <li>
          <strong>Text zloženia</strong>, ktorý vložíš alebo ktorý sa rozpozná z fotky, a výsledok analýzy. Ukladáme ich, aby
          fungoval trvalý odkaz na výsledok a aby sme mohli dopĺňať neznáme zložky. Neobsahujú osobné údaje.
        </li>
        <li>
          <strong>Fotka zloženia</strong> sa použije iba na prepis textu a neukladá sa. Na prepis využívame službu
          Claude od spoločnosti Anthropic, ktorej sa fotka odošle na spracovanie.
        </li>
        <li>
          <strong>Meno a e-mail</strong>, ak si vyžiadaš celý rozbor. Právny základ: vybavenie tvojej požiadavky
          (zaslanie rozboru). E-maily posielame cez službu Resend.
        </li>
        <li>
          <strong>Súhlas s marketingom</strong> je podmienkou bezplatného rozboru: nástroj poskytujeme zadarmo výmenou za
          súhlas so zasielaním noviniek a ponúk, čo uvádzame priamo pri formulári. Právny základ: tvoj súhlas. Ukladáme
          presné znenie súhlasu a čas jeho udelenia. Súhlas môžeš kedykoľvek odvolať odkazom v e-maile alebo napísaním
          na {OPERATOR.contact}. Odvolanie nemá vplyv na rozbor, ktorý si už dostal.
        </li>
        <li>
          <strong>Ochrana proti spamu:</strong> z IP adresy ukladáme iba jednosmerný odtlačok (nie samotnú adresu), najviac 24 hodín.
          Formuláre chráni služba Cloudflare Turnstile.
        </li>
        <li>
          <strong>Odpovede o psovi</strong> (meno psa, plemeno, hmotnosť, vek, aktivita, zameranie, alergie – bez tvojho mena
          a e-mailu) pri zobrazení výsledku odovzdáme konfigurátoru Granule na mieru na granula.sk, ktorý prevádzkuje ten istý
          prevádzkovateľ ({OPERATOR.name}). Vďaka tomu sa ti po kliknutí na odporúčanie otvorí rovno výsledok a nemusíš otázky
          vypĺňať znova.
        </li>
        <li>
          <strong>Kontaktný formulár pre predajcov a výrobcov</strong> (meno, firma, e-mail, prípadne telefón a správa).
          Použijeme ho len na odpoveď a dohodu o spolupráci. Právny základ: vybavenie tvojej požiadavky. Správa nám príde
          e-mailom cez službu Resend a do databázy sa neukladá.
        </li>
      </ul>

      <h2>Ako dlho údaje uchovávame</h2>
      <p>
        E-mail uchovávame do odvolania súhlasu, najviac 3 roky od tvojej poslednej aktivity. Analýzy bez osobných údajov
        uchovávame, kým je porovnávač v prevádzke. Správy z formulára pre predajcov a výrobcov uchovávame počas
        komunikácie a najviac 3 roky od posledného kontaktu.
      </p>

      <h2>Kde sú údaje uložené</h2>
      <p>Databáza beží v službe Supabase, web v službe Vercel. Údaje nepredávame ani neposkytujeme výrobcom krmív.</p>

      <h2>Tvoje práva</h2>
      <p>
        Máš právo na prístup k údajom, ich opravu, vymazanie, obmedzenie spracúvania, prenosnosť a právo namietať.
        Žiadosť pošli na {OPERATOR.contact}. Máš tiež právo podať sťažnosť Úradu na ochranu osobných údajov SR.
      </p>
    </article>
  );
}
