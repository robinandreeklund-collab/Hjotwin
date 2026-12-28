# Strandpromenadens hus · inventering V96

[Öppna sökbar karta](fasad96.html) · [Tabell för Excel](fasad96.csv) · [Konturer i GeoJSON](fasad96.geojson) · [Förhandsbild](studio/fasad96qa.jpg)

Från [Långgatans anslutning till Gamla Landsvägen](https://www.openstreetmap.org/way/599258787) mäter den lokala gångvägslinjen 861 m. Spelguidningen i promenade95.js slutar nära x1329. Inventeringen fortsätter till x1415,28 / z−9,40. Inga demofiler är ändrade.

171 byggnadsdelar från Lantmäteriet och åtta kompletterande OSM-konturer finns i tabellen. Flera delar kan tillhöra samma bostad. Av 171 har sex egna modellinsatser i V90 och V93. 134 träffar grundmodellens tak med minst 50 procent av sin yta, åtta med under 50 procent men minst en procent och 23 med mindre än en procent. Träff i taklagret är endast ett mått på planläget. Fel takform, höjd och fasad kan kvarstå även vid full träff.

## Korrigera i denna ordning

| Prioritet | FID | Lägeskontroll och åtgärd |
|---|---|---|
| P1 | 69 | Repslagaregatan 1, centrum x614,73 / z220,81. Uppmätt bredd 25,95 m. V93 finns. Kontrollera båda flyglarna, mittpartiets indrag och anslutningen till gräset innan detaljer ändras. Se [V93](fasad93.md). |
| P1 | 9097, 2061, 1414, 3759 | Fiskaregränd 1 och sannolika Sjöbacka, sedan Sjövik och nr 7. Kontrollera mot [kommunens bilder s.199–200](https://hjo.se/globalassets/dokument/samhallsbyggnad/bygga-bo-och-miljo/bygglov-och-byggregler/kulturmiljoer-i-hjo-stad-20170526.pdf#page=199). Sjöbacka har glasveranda och valmade sidopartier. Adresskopplingen vid 2061 är en tolkning. |
| P1 | 5248 | Liten mörk takyta mellan promenaden och Jönköpingsvägen nära Gamla Landsvägen. Centrum x1355,20 / z−5,60. Ingen takträff, ca 5 m från gångvägen. [Orto](studio/fasad96end.jpg). Kontrollera funktion och höjd innan modellering. |
| P1 | 7365, 3363 | Två tydliga tak i ortot vid x603 och x618 på bakre sidan av kvarteret mot Vallgatan, med 357 respektive 250 laserträffar. Ingen träff i grundmodellens tak. Kontrollera att inte andra separata modeller redan ersätter dem. |
| P1 | 12495, 5759, 2046 | Sannolika Gösen 1–3. Kontrollera koppling till Jönköpingsvägen 14–16 enligt [s.195–197](https://hjo.se/globalassets/dokument/samhallsbyggnad/bygga-bo-och-miljo/bygglov-och-byggregler/kulturmiljoer-i-hjo-stad-20170526.pdf#page=195). De två första har adresser på Kosackvägen i OSM. Undvik att skapa dubbla hus. |
| P2 | 5048, 5049, 3765, 10588, 10589, 4044, 9780 | Kontrollera [V90](fasad90.md) och gårdarna vid Fiskaregränd 4 och 6. Kommunens adress för Blombacka avviker från OSM. |
| P2 | 1274, 7584, 3435, 3434, 2309, 7803, 6078 m.fl., 6139 m.fl., 8719 | Följ strandvillor och hörnhus vid Sjömansgatan och Gärdhemsvägen söderut. Samla små tillbyggnader före projektering. |
| P2 | 7010, 6719, 11657, 2395, 2483, 10517, 7765, 11309, 11308, 285, 7009, 9454, 956, 6649 | Fortsätt från Kosackvägen 7A–D till den södra anslutningen. Fastställ gatunamnet för nr 18. Kontrollera även uthusen i tabellen och de åtta extra OSM-konturerna. |
| P3 | Övriga | Kontrollera bakre kvarter, småhusdelar och uthus. Skilj trädkronor från hustak med foto och lasersnitt. |

## Kartblad och tolkning

[1 · x590–730](studio/fasad96karta1.jpg) · [2 · x730–870](studio/fasad96karta2.jpg) · [3 · x870–1010](studio/fasad96karta3.jpg) · [4 · x1010–1150](studio/fasad96karta4.jpg) · [5 · x1150–1290](studio/fasad96karta5.jpg) · [6 · x1290–1430](studio/fasad96karta6.jpg)

Vättern ligger upptill. Lokala koordinater följer quay12. Kartornas ljusblå linje är gångvägen i OSM, den smalare är [Jönköpingsvägen](https://www.openstreetmap.org/way/27258019). Turkos visar V90/V93, korall låg takträff, rosa extra OSM-objekt, gult P1/P2 och ljusgrått P3. Koder som börjar med O är lokala etiketter. Fullständigt OSM-id finns i tabellen.

* Urvalet omfattar alla konturer i byggnad_kn1497.gpkg som berör en zon på 112 m från gånglinjen med centrum x590–1425. Bredden omfattar de närliggande parallellgatorna. Det är en definierad granskningszon, så enstaka avlägsna hus i siktlinjer utanför zonen kan tillkomma. Åtta objekt i osm_hjo.json överlappar ingen inkluderad byggnad med mer än fyra procent av sin egen yta. De redovisas separat tills deras lägen har bekräftats.
* FID, planarea och centroid hämtas ur det lokala kartuttaget. GeoJSON använder WGS84 i ordningen longitud, latitud. Första rad betyder att en linje i plan från närmaste punkt på gångvägen till en inre punkt i byggnaden inte passerar mer än en meter genom en annan byggnadsdel över 24 m². Metoden tar ingen hänsyn till höjder, träd eller staket.
* Adress är en uppgift från det lokala OSM-uttaget. Byggnader matchas genom maximal skärningsarea delad med unionens area. Vid högst 38 procents överlappning markeras osäkerhet. 56 adressträffar är över tröskeln, 31 är svaga, en är tolkad från inventeringen och 91 saknar adress, främst uthus. Kopplingarna ersätter inte ett kommunalt adressregister.
* Takträff beräknas på projektionen av trianglarna i Tak.bin innan den äldre geometrin maskas. Övriga material och senare skriptbyggda hus ingår inte. Laser är 92:a percentilen av alla returer i konturen och mark är medianen av markklassade punkter i omgivande rektangel med 7 m marginal, exklusive konturen. Båda i RH2000 minus 88,74 m. Träd, skorstenar och små urval kan ge missvisande takvärden.
* [Ortofoto 2026](https://api.lantmateriet.se/stac-bild/v1/collections/orto-k2-2026/items/o64600_4575_25_mr26) från Lantmäteriet, [laser](https://api.lantmateriet.se/stac-hojd/v1/collections/dsm-skoglig-copc/items/22b013-64600_4575_25), [OpenStreetMap-bidragsgivare](https://www.openstreetmap.org/copyright) och [Hjo kommuns inventering](https://hjo.se/globalassets/dokument/samhallsbyggnad/bygga-bo-och-miljo/bygglov-och-byggregler/kulturmiljoer-i-hjo-stad-20170526.pdf#page=194). För strandsträckan är den lokala ortofotorutan o64600_4575_25_mr26.tif, även där tidigare rapporter länkar till den nordligare rutan.

## Reproduktion

[Urval](studio/fasad96geo.py) · [Takanalys](studio/fasad96audit.py) · [Orto](studio/fasad96ortho.py) · [Laser](studio/fasad96height.py) · [Kartblad och export](studio/fasad96sheet.py) · [Sökbar tabell](studio/fasad96index.py) · [Kontrollskript](studio/fasad96check.cjs).

I studio körs python -B fasad96ortho.py, python -B fasad96sheet.py, python -B fasad96index.py och node fasad96check.cjs. Alla sex kartblad kunde laddas i dolt Chrome. Sökning på Sjöbacka gav 2061. P1-filtret gav 11 poster. Totalt 179 unika nycklar och 179 rader i både GeoJSON och CSV. Inga sidfel.
