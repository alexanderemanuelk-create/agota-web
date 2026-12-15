/*
 * Vytvorí obchodne-podmienky.pdf a ochrana-osobnych-udajov.pdf.
 * Doplň UDAJE a spusti: node pravne/generuj.js
 * Prázdny údaj ('') okrem telefónu sa v PDF zvýrazní ako [DOPLNIŤ] a dokument dostane označenie NÁVRH.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');

const UDAJE = {
  obchodneMeno: 'Samuel Aurel Kopáč', // presne podľa živnostenského / obchodného registra
  sidlo: 'Koliesko 700/17, 059 40 Liptovská Teplička, Slovenská republika', // miesto podnikania alebo sídlo
  ico: '57744858',
  register: 'Živnostenský register', // TODO: doplniť okresný úrad a číslo živnostenského registra
  platitelDph: 'Nie je platiteľom DPH', // 'nie je platiteľom DPH' alebo 'IČ DPH: SK...'
  telefon: '', // TODO: kým je prázdny, riadok sa v PDF vynechá; vyžaduje § 4 ods. 1 písm. c) zákona č. 22/2004 Z. z.
  email: 'agotatruck@gmail.com',
  vznikZivnosti: '8. 7. 2026',
  zverejnene: '15. 12. 2026', // pri zmene textu uprav dátum
};

const POPISY = {
  obchodneMeno: 'obchodné meno', sidlo: 'sídlo / miesto podnikania', ico: 'IČO',
  register: 'register a číslo zápisu', platitelDph: 'platiteľ DPH áno/nie, IČ DPH',
  telefon: 'telefónne číslo', email: 'e-mail', vznikZivnosti: 'dátum vzniku živnosti',
  zverejnene: 'dátum zverejnenia',
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const u = (k) => (UDAJE[k] ? esc(UDAJE[k]) : `<mark>[DOPLNIŤ: ${POPISY[k]}]</mark>`);

const prevadzkovatel = `
<table>
<tr><th>Obchodné meno</th><td>${u('obchodneMeno')}</td></tr>
<tr><th>Sídlo / miesto podnikania</th><td>${u('sidlo')}</td></tr>
<tr><th>IČO</th><td>${u('ico')}</td></tr>
<tr><th>Zápis v registri</th><td>${u('register')}</td></tr>
<tr><th>DPH</th><td>${u('platitelDph')}</td></tr>
<tr><th>E-mail</th><td>${u('email')}</td></tr>
${UDAJE.telefon ? `<tr><th>Telefón</th><td>${u('telefon')}</td></tr>` : ''}
</table>`;

const podmienky = `
<h2>1. Prevádzkovateľ</h2>
<p>Prevádzkovateľom webovej stránky Agota Food Truck (ďalej len „stránka“) je:</p>
${prevadzkovatel}

<h2>2. Na čo stránka slúži</h2>
<p>Stránka informuje o food trucku Agota, o podujatiach a o mieste, kde ho možno nájsť, a umožňuje poslať recenziu.</p>
<p>Cez stránku nie je možné objednať ani zaplatiť tovar alebo služby. Používaním stránky preto nevzniká kúpna zmluva. Jedlo a nápoje sa predávajú osobne pri food trucku.</p>

<h2>3. Informácie na stránke</h2>
<p>Informácie o podujatiach, termínoch a ponuke majú informatívny charakter a môžu sa zmeniť, napríklad pre počasie alebo rozhodnutie organizátora. Pri predaji platí ponuka, ceny a údaje o alergénoch uvedené priamo pri food trucku.</p>

<h2>4. Recenzie</h2>
<p>Recenziu môže poslať návštevník, ktorý má s food truckom osobnú skúsenosť. Pred odoslaním potvrdzuje, že recenzia vyjadruje jeho skutočný názor a že za ňu nedostal odmenu.</p>
<p>Recenzia sa doručí prevádzkovateľovi e-mailom a na stránke sa automaticky nezverejňuje. Nesmie obsahovať protiprávny obsah ani zasahovať do práv iných osôb.</p>

<h2>5. Autorské práva</h2>
<p>Texty, fotografie, logo a grafika na stránke sú chránené právnymi predpismi o duševnom vlastníctve. Bez súhlasu prevádzkovateľa alebo iného nositeľa práv ich možno použiť len v rozsahu, ktorý dovoľuje zákon.</p>

<h2>6. Služby a odkazy tretích strán</h2>
<p>Stránka obsahuje mapu a odkazy na služby spoločnosti Google. Na ich používanie sa vzťahujú podmienky tejto spoločnosti.</p>

<h2>7. Reklamácie a riešenie sporov</h2>
<p>Reklamáciu jedla, nápoja alebo služby možno uplatniť priamo pri food trucku alebo na kontaktoch uvedených v bode 1. Práva spotrebiteľa vyplývajúce z právnych predpisov nie sú týmito podmienkami obmedzené.</p>
<p>Ak spotrebiteľ nie je spokojný s vybavením reklamácie alebo sa domnieva, že prevádzkovateľ porušil jeho práva, môže ho požiadať o nápravu. Ak prevádzkovateľ žiadosť zamietne alebo na ňu neodpovie do 30 dní od jej odoslania, spotrebiteľ môže podať návrh na alternatívne riešenie sporu podľa zákona č. 391/2015 Z. z., napríklad Slovenskej obchodnej inšpekcii. Právo obrátiť sa na súd tým nie je dotknuté.</p>

<h2>8. Orgán dozoru</h2>
<p>Slovenská obchodná inšpekcia, Inšpektorát SOI pre Prešovský kraj<br>Obrancov mieru 6, 080 01 Prešov<br>www.soi.sk</p>

<h2>9. Osobné údaje a cookies</h2>
<p>Spracúvanie osobných údajov opisuje samostatný dokument Ochrana osobných údajov. Informácie o cookies a možnosť zmeniť súhlas sú v pätičke stránky.</p>

<h2>10. Záverečné ustanovenia</h2>
<p>Vzťahy súvisiace s používaním stránky sa riadia právnym poriadkom Slovenskej republiky. Prevádzkovateľ môže podmienky zmeniť, aktuálne znenie je vždy dostupné na stránke.</p>
<p>Podmienky sa vzťahujú na činnosť prevádzkovateľa od vzniku živnosti ${u('vznikZivnosti')}. Toto znenie bolo zverejnené ${u('zverejnene')}.</p>`;

const sukromie = `
<p>Tento dokument vysvetľuje, aké osobné údaje spracúvame na webovej stránke Agota Food Truck. Riadime sa nariadením (EÚ) 2016/679 (GDPR) a platným slovenským zákonom o ochrane osobných údajov.</p>

<h2>1. Kto údaje spracúva</h2>
${prevadzkovatel}
<p>S otázkami a žiadosťami o osobných údajoch sa obráťte na uvedený e-mail.</p>

<h2>2. Aké údaje spracúvame a prečo</h2>
<table class="grid">
<tr><th>Situácia</th><th>Údaje</th><th>Účel</th><th>Právny základ</th></tr>
<tr><td>Odoslanie recenzie</td><td>E-mail, hodnotenie, text recenzie</td><td>Vybavenie spätnej väzby a zlepšovanie služieb</td><td>Oprávnený záujem, čl. 6 ods. 1 písm. f) GDPR: poznať názor zákazníkov a vedieť naň odpovedať</td></tr>
<tr><td>E-mail, ktorý nám pošlete</td><td>E-mail, obsah správy, priložené fotografie</td><td>Vybavenie správy</td><td>Oprávnený záujem, čl. 6 ods. 1 písm. f) GDPR: odpovedať na správy</td></tr>
<tr><td>Zobrazenie stránky</td><td>IP adresa a technické údaje o požiadavke</td><td>Doručenie a bezpečnosť stránky</td><td>Oprávnený záujem, čl. 6 ods. 1 písm. f) GDPR: prevádzka bezpečnej stránky</td></tr>
<tr><td>Analytika</td><td>Navštívená stránka, čas, zdroj návštevy, približná poloha, typ zariadenia a prehliadača</td><td>Súhrnná štatistika návštevnosti</td><td>Súhlas, čl. 6 ods. 1 písm. a) GDPR</td></tr>
<tr><td>Mapa Google</td><td>IP adresa a údaje, ktoré si vyžiada Google</td><td>Zobrazenie mapy</td><td>Súhlas, čl. 6 ods. 1 písm. a) GDPR</td></tr>
</table>
<p>Poskytnutie údajov je dobrovoľné. Bez e-mailu a textu však recenziu nie je možné odoslať.</p>

<h2>3. Komu sa údaje sprístupňujú</h2>
<ul>
<li><strong>Vercel Inc. (USA)</strong> – hosting stránky a analytika Vercel Web Analytics.</li>
<li><strong>EmailJS Pte. Ltd. (Singapur)</strong> – odoslanie formulára recenzie e-mailom. Servery služby sú v USA.</li>
<li><strong>Google</strong> – e-mailová schránka Gmail, do ktorej prichádzajú správy, a mapa Google, ak si ju zobrazíte.</li>
</ul>
<p>Údaje môžeme poskytnúť aj orgánom verejnej moci, ak nám to ukladá zákon.</p>

<h2>4. Prenos mimo Európskeho hospodárskeho priestoru</h2>
<p>Uvedené služby môžu spracúvať údaje v USA. Vercel uvádza účasť v rámci EÚ – USA pre ochranu osobných údajov (Data Privacy Framework). EmailJS pri prenose používa štandardné zmluvné doložky EÚ. O zárukách spoločnosti Google informujú jej pravidlá ochrany súkromia na policies.google.com/privacy.</p>

<h2>5. Ako dlho údaje uchovávame</h2>
<ul>
<li>Recenzie a e-maily: kým sú potrebné na vybavenie vašej spätnej väzby alebo správy. Skôr ich vymažeme, ak o to oprávnene požiadate alebo úspešne namietnete proti spracúvaniu.</li>
<li>Analytika: identifikátor návštevy sa podľa poskytovateľa automaticky zahodí po 24 hodinách, zostávajú súhrnné štatistiky.</li>
<li>Záznam o voľbe cookies: 6 mesiacov vo vašom prehliadači.</li>
</ul>

<h2>6. Cookies</h2>
<p>Nevyhnutné cookies a lokálne úložisko si pamätajú vašu voľbu a jazyk. Analytika sa zapne len so súhlasom a mapa až po súhlase alebo po kliknutí na „Zobraziť mapu“. Súhlas môžete kedykoľvek odvolať v pätičke cez „Nastavenia cookies“. Odvolanie nemá vplyv na zákonnosť spracúvania pred ním. Podrobný zoznam je na stránke Cookies.</p>

<h2>7. Vaše práva</h2>
<ul>
<li>získať prístup k svojim údajom a ich kópiu,</li>
<li>žiadať opravu, vymazanie alebo obmedzenie spracúvania,</li>
<li><strong>namietať proti spracúvaniu založenému na oprávnenom záujme,</strong></li>
<li>na prenosnosť údajov, ak sa spracúvajú na základe súhlasu a automatizovane,</li>
<li>kedykoľvek odvolať súhlas.</li>
</ul>
<p>Žiadosť vybavíme bez zbytočného odkladu, najneskôr do jedného mesiaca. Túto lehotu možno v zložitých prípadoch predĺžiť o ďalšie dva mesiace, o čom by sme vás informovali.</p>
<p>Ak si myslíte, že údaje spracúvame nezákonne, môžete podať sťažnosť dozornému orgánu:</p>
<p>Úrad na ochranu osobných údajov Slovenskej republiky<br>Galvaniho 7/B, 821 04 Bratislava<br>tel. +421 2 32 31 32 14, dataprotection.gov.sk</p>

<h2>8. Automatizované rozhodovanie</h2>
<p>Osobné údaje nepoužívame na automatizované rozhodovanie ani profilovanie.</p>

<h2>9. Účinnosť</h2>
<p>Prevádzkovateľ podniká od ${u('vznikZivnosti')}. Toto znenie je účinné od zverejnenia ${u('zverejnene')}. Aktuálne znenie je vždy dostupné na stránke.</p>`;

const navrh = Object.entries(UDAJE).some(([k, v]) => !v && k !== 'telefon')
  ? '<p class="navrh">NÁVRH – pred zverejnením treba doplniť zvýraznené údaje</p>' : '';

const html = (nadpis, telo) => `<!DOCTYPE html><html lang="sk"><head><meta charset="utf-8"><title>${nadpis} – Agota Food Truck</title><style>
@page { size: A4; margin: 15mm 18mm; }
body { margin: 0; font: 10.5pt/1.5 "Segoe UI", Arial, sans-serif; color: #071a0f; }
h1 { font-size: 22pt; line-height: 1.2; margin: 0 0 6mm; padding-bottom: 4mm; border-bottom: 2px solid #a01d20; }
h2 { font-size: 12.5pt; margin: 6mm 0 2mm; color: #a01d20; break-after: avoid; }
p { margin: 0 0 2.5mm; orphans: 3; widows: 3; } ul { margin: 0 0 2.5mm; padding-left: 6mm; }
table { width: 100%; border-collapse: collapse; margin: 0 0 3mm; } tr { break-inside: avoid; }
th, td { text-align: left; vertical-align: top; padding: 1.5mm 2mm; border-bottom: 1px solid #d5d9d6; }
th { width: 32%; font-weight: 600; } .grid { font-size: 9pt; } .grid th { width: auto; }
mark { background: #ffe680; } .navrh { padding: 2mm 3mm; background: #ffe680; font-weight: 700; }
.znacka { color: #5c6b62; margin: 0 0 1mm; }
</style></head><body><p class="znacka">Agota Food Truck</p><h1>${nadpis}</h1>${navrh}${telo}</body></html>`;

const edge = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].find((p) => fs.existsSync(p));
if (!edge) throw new Error('Microsoft Edge sa nenašiel.');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agota-pdf-'));
for (const [subor, nadpis, telo] of [
  ['obchodne-podmienky', 'Obchodné podmienky', podmienky],
  ['ochrana-osobnych-udajov', 'Ochrana osobných údajov', sukromie],
]) {
  const zdroj = path.join(tmp, `${subor}.html`);
  const ciel = path.join(__dirname, `${subor}.pdf`);
  fs.writeFileSync(zdroj, html(nadpis, telo));
  fs.rmSync(ciel, { force: true });
  execFileSync(edge, ['--headless', '--disable-gpu', `--user-data-dir=${path.join(tmp, 'profil')}`,
    '--no-pdf-header-footer', `--print-to-pdf=${ciel}`, pathToFileURL(zdroj).href], { stdio: 'ignore' });
  if (!fs.existsSync(ciel)) throw new Error(`Nepodarilo sa vytvoriť ${ciel}`);
  console.log(`Vytvorené: ${ciel}`);
}
try { fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch {}
