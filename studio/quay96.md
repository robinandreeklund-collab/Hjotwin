# Villa vid Jönköpingsvägen 9

## Vad går att belägga?

[Byggnadsgeometrierna](../geodata16/byggnad_kn1497.gpkg) från Lantmäteriet har FID 3435 och 3434. Huvudvolymens fyra hörn i quay12 är (831,97 / 162,85), (841,78 / 160,94), (843,45 / 169,59) och (833,64 / 171,50). Planmått cirka 9,99 × 8,81 m. Den mindre volymen framför är cirka 2,48 × 0,97 m. [OSM 1445211533](https://www.openstreetmap.org/way/1445211533) ger adressen. Huset ligger något förskjutet jämfört med OSM och den gamla modellen, så lantmäterigeometrin styr. [Hittas områdesuppgifter](https://www.hitta.se/v%C3%A4stra%2Bg%C3%B6talands%2Bl%C3%A4n/hjo/j%C3%B6nk%C3%B6pingsv%C3%A4gen%2B9/omr%C3%A5de/1012948035) anger 1930 som byggår. [Kommunens inventering](https://hjo.se/globalassets/dokument/samhallsbyggnad/bygga-bo-och-miljo/bygglov-och-byggregler/kulturmiljoer-i-hjo-stad-20170526.pdf#page=191) ger lokal arkitektur och byggnadstyper på sidorna 188–200. Den ger ingen verifierad fasadbild av nr 9.

[Ortofotot i husets riktning](quay96site.jpg) från [1 maj 2026](https://api.lantmateriet.se/stac-bild/v1/collections/orto-k2-2026/items/o64600_4575_25_mr26) visar rött tak med brytning och avfasade övre gavlar, mörk skorsten, ljus utskjutande mittdel, trädgårdsgång, gräns längs gatan och lägre anläggning på baksidan. [Visit Hjos flygfoto](https://www.vastsverige.com/hjo/artiklar/strandpromenaden-i-hjo/) och [lokal översikt](../geodata16/badv90.png) visar grannskapet från vattnet. Träd och perspektiv gör att enskilda öppningar inte kan avläsas tillförlitligt.

[Laserdata från 2022](https://api.lantmateriet.se/stac-hojd/v1/collections/dsm-skoglig-copc/items/22b013-64600_4575_25), lokalt coast89.npz, har marknivå 3,1–3,3 m vid framsidan räknat över 88,74 m RH 2000. Återkommande laserreturer på taket ger 7,1 m vid takfoten, cirka 10 m vid brytningen och 11,7 m vid nocken. Skorstenstoppen ligger nära 12,7 m. År 2022 fanns också höga returer i trädgården som saknar tydlig motsvarighet i det nyare ortot. Enstaka returer på 13,8 m över främre takfallet har inte använts som takhöjd.

**Gestaltning med osäkerhet.** Färg på puts, detaljer och dörrar, fönsterantal och indelning, placering av entréer, trappor, balkongräcke, takkupans mått, häck och staket är tolkningar. Det låga bakre partiet har fått en öppen terrass. Inget underlag bekräftar insidan eller privat gångrätt. Startpunkten och den guidade turen ligger på gatan.

## Integration

Anropa require('./quay96patch.cjs')(s) på joint95main, joint95nature, joint95controls och joint95atlas. Ny plats villaStop96 och #nio96. Det tidigare generiska skalet Byggnader trianglar 54026–54057 och Tak 12020–12023 flyttas under mark före geometri och kollisioner skapas. Den nya volymen har separata hinder för mark och kamera. Glas, fönsterbågar, stenfot, tak med valm och profilerade pannor, plåtdetaljer, snickerier och trädgård är grupperade per material.

node quay96build.cjs bygger separat från city95build.mjs. node quay96test.cjs old run finish och node quay96results.cjs old run finish körs från studio med server på 8745. Alla vyer från dold Chrome 950 × 600.

## Resultat

Med python quay96survey.py kan geometri, takorienterad bild och stickprov i laserdata återskapas lokalt. Medianvärden för de avgränsade banden är gårdsplan 3,18 m (55 punkter), takfot 7,065 m (6 punkter), takbrytning 9,96 m (8 punkter), nära nock 11,615 m (4 punkter) och skorsten 12,715 m (2 punkter).

[Före](quay96oldsheet.jpg), [första prov](quay96runsheet.jpg), [regn](quay96run6.jpg), [snö](quay96run7.jpg), [från strandpromenaden](quay96run14.jpg). Vid gång på gatan gav W och 40 ms simuleringssteg 5,3 mm största nivåskillnad i båda riktningarna både före och efter. Den automatiska turen till Sjömansgatan avslutades i båda perspektiven efter 1903 simuleringssteg. En kontroll vid västra husväggen passerar x −0,54 och z 1,87 i den nya huslokala ramen, en punkt innanför det tidigare generiska skalet. Uppför trappan stannar figuren framför dörren. Maximal höjdförändring under ett 40 ms steg 101 mm och ögonhöjdsförändring 48 mm.

Prestanda med kamera riktad mot huset vid gatan under 80 bildintervall efter uppvärmning var 59,78 bilder/s före och 59,92 bilder/s efter första ombyggnaden. Ritanrop ökade från 456 till 462 och trianglar från 948 383 till 954 459 i den vyn.

[Slutbilder](quay96finishsheet.jpg) och [altanhörn efter korrigering](quay96finish13.jpg). Första provet visade en glipa under altanen i sluttningen. Sockeln fördjupades utan att flytta överkanten och gångplattorna drogs fram till trappan. I 0,5 m rutnät från förebilden ligger minsta marknivån under altanen på 2,85 m och den nya sockelbottnen på 1,79 m. Slutprovet gav 60,38 bilder/s.
