# Punkten

En enkel webbapp för fältinventering. Tryck på **Punkt** och prata in ett kort memo eller skriv en notis. Position (SWEREF 99 TM), datum och tid sparas automatiskt. Bestäm arterna i efterhand och rapportera dem till Artportalen.

## Funktioner
- Ljud- eller textpunkt med GPS-position i SWEREF 99 TM (den noggrannaste positionen under inspelningen sparas)
- Platsnamn som följer med alla nya punkter tills det ändras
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
