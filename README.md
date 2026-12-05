# Punkten

En enkel webbapp för fältinventering. Tryck på **Punkt** och prata in ett kort memo eller skriv en notis. Position (SWEREF 99 TM), datum och tid sparas automatiskt. Bestäm arterna i efterhand och rapportera dem till Artportalen.

## Funktioner
- Ljud- eller textpunkt med GPS-position i SWEREF 99 TM, med upp till 3 foton ("Spara + foto", sedan "+")
- Fyndplats som följer med alla nya punkter tills den ändras. Tryck på ”Fyndplats” för automatiskt namn: närmaste ortnamn (t.ex. ”Penningknölen” eller ”Sergels torg”), som byter när du går in i ett nytt område och fungerar offline
- Bibliotek grupperat per datum
- Bestäm arter: gå igenom punkterna en i taget, lyssna på memot och skriv arten, med förslag från en artlista som lär sig av det du skriver
- Rapportera: markera fynd per datum eller ett och ett, kopiera dem och öppna Artportalens import (`artportalen.se/ImportSighting`). Fynden hamnar i Granska fynd.
- Markering av vilka fynd som redan är skickade
- Fungerar offline efter första besöket (service worker)
- Export till GeoJSON (EPSG:3006) för QGIS

All data sparas lokalt i webbläsaren på enheten. Inget skickas till någon server.

## Inställningar på Artportalen (en gång)
Mina sidor → Inställningar: koordinatsystem **SWEREF 99 TM** och artnamn på **svenska**.

## Publicera
Statisk sida utan byggsteg. På Cloudflare Pages: framework preset **None**, build command tomt, build output directory `/`.

Höj `VERSION` i `sw.js` vid varje uppdatering, så att installerade mobiler hämtar den nya versionen.

## Färger och typsnitt
- Färger: #004851 (mörk petrol) och #007680 (teal).
- Rubriker: Roboto Bold. Mindre rubriker: Arial Bold. Text: Arial.
- Typsnitten ligger i `fonts/` så att de fungerar offline. Där Arial saknas (Android) används Punkten Sans, en bantad Liberation Sans som har samma mått som Arial. Både Roboto och Liberation Sans är licensierade under SIL Open Font License (se licensfilerna i `fonts/`).

## Ortnamn
Mappen `ortnamn/` innehåller Lantmäteriets ortnamnsregister för hela Sverige (Ortnamn Nedladdning, vektor, © Lantmäteriet, CC BY 4.0), uppdelat i rutor om 100 × 100 km i SWEREF 99 TM. Varje ruta är en JSON-fil: `s` = socknar/städer, `n` = namn som `[x, y, typ, namn, socken]` där x och y är meter från rutans sydvästra hörn. Typerna står i `index.json`. Anläggningar (parker, torg, hamnar, dammar, rösen …) är med, men inte leder, stigar, vägar, spår och trafikplatser. Socknen visas som grå info i biblioteket; i Artportalen räknas socken, kommun och landskap fram ur koordinaterna. Uppdatera ungefär en gång om året.

## Vatten
Mappen `vatten/` innehåller sjöar, vattendragsytor, anlagt vatten och hav ur Lantmäteriets Topografi 50 Nedladdning, vektor (mark, © Lantmäteriet, CC0), förenklade till ungefär 8 m noggrannhet. Filerna är 100 × 100 km och innehåller rutor om 10 × 10 km (nyckel `tx_ty` i 10 km-enheter, SWEREF 99 TM). Varje ruta är en lista av ringar `[x0, y0, dx1, dy1, …]` i meter från rutans sydvästra hörn. Appen använder dem så att fyndplatsen blir ett namn på samma sida av en sjö eller älv som du står. Filerna hämtas när de behövs och sparas sedan för offline.
