# V96 • Fiskaregränd 1 och trappan från Strandpromenaden

## Integration

studio/play96.py tillämpar mainpatch på joint95main, naturepatch på joint95nature och patch på joint95duvan i city95build.mjs. Fragmenten heter play96villa.js, play96garden.js och play96stairs.js. Fristående testbygge i studio med python -B play96.py och node play96build.mjs --qa. Testskriptet play96final.cjs C förutsätter server på port 8745. A är tidigare city95. Separata filer har använts i samtliga steg.

## Källor och läge

Hjo kommun beskriver Wallinsstugan 5 på [sidan 199 i Kulturmiljöer i Hjo stad](https://hjo.se/globalassets/dokument/samhallsbyggnad/bygga-bo-och-miljo/bygglov-och-byggregler/kulturmiljoer-i-hjo-stad-20170526.pdf#page=199). Det är ett privat bostadshus vid Fiskaregränd 1 från omkring 1890–1905. Bilden visar den vita putsfasaden, gröna korspostfönster, veranda med glas på tre sidor, balkong, två skorstenar, stensockel och tomtens staket. [Sidan 188](https://hjo.se/globalassets/dokument/samhallsbyggnad/bygga-bo-och-miljo/bygglov-och-byggregler/kulturmiljoer-i-hjo-stad-20170526.pdf#page=188) visar hur byggnaden och trappans fem steg ligger i förhållande till strandgången, stenmuren och grannen Blombacka. Samma vy finns även på s. 8. Arbetsfoton från lokala kultur.pdf är play96p199_0.jpg och play96p188_0.jpg. De används som referens och ingår inte i spelbygget.

Byggnadskontur från Lantmäteriets lokala geodata16/byggnad_kn1497.gpkg, FID 9097. Den sjövända fasaden från (693,113 / 198,011) till (680,031 / 200,619) är 13,34 m bred. Gaveln är cirka 9,42 m djup. Den bakre utskjutande delen i kartkonturen finns med. Den sjövända glasverandan framgår bättre av foton, [ortofoto 1 maj 2026](https://api.lantmateriet.se/stac-bild/v1/collections/orto-k2-2026/items/o64600_4575_25_mr26) och lasern. play96site.jpg, play96focus.jpg och play96grid.jpg dokumenterar kartkonturer och mätning. Byggnader-trianglar [53446,53486) och Tak [11896,11904) har maskerats efter kontroll av intilliggande hus. Ingen annan befintlig byggnad har ersatts.

[Laser 12 mars 2022](https://api.lantmateriet.se/stac-hojd/v1/collections/dsm-skoglig-copc/items/22b013-64600_4575_25) finns lokalt i play96laser.npz med lokala x, z, klass, intensitet och höjd över 88,74 m. Vid sjöfasaden ligger gräsmattan kring +4,8 till +5,1. Takfoten är omkring +10,2 m, nocken +13,0 och två separata toppar vid +14,14 respektive +14,15 bekräftar skorstenarnas placering. Returer framför fasaden nära +8,1 och +9,3 motsvarar verandans övre bjälklag och balkongräcket. Bildreferensen s. 188 är äldre än ortofotot. Det större lövträdet i tomtens södra del har stöd i nyare ortofoto och laser upp till +12,3.
## 3D och osäkerheter

Paneler, profilerade korspostfönster, veranda med glas på tre sidor, balkongräcke, takkupor, gavelröste och runt fönster, avvattning och skorstenskrön är egen geometri. Placeringen av skylt och fönster samt den vita och gröna paletten är bildtolkningar. Exakt kulör, växtarter och bakre entré är osäkra. Småbyggnaderna bakom tomten och grannvillan Sjöbacka, FID 2061, återstår. Ett klick inom tomten ger information och anger att det är en privatbostad.

Trappan i V95 var en uppskattad ramp. Sidan 188 ger nu stöd för fem steg och en låg mur av två skift längs gångvägen. V96 har synliga steg och ett dolt utjämnat underlag för gång. Murens utbredning i sidled och stenarnas mått är uppskattade. Trappans nya yta ligger i den gamla anslutningen från gångvägen upp mot Fiskaregränd. Vänstra och högra tomtgränser utanför den dokumenterade fasadvyn är osäkrare.

## QA

* A visade en stor generisk volym med röd fasad och brant tak. Se studio/play96A_0.jpg och play96A_2.jpg.
* B avslöjade små mörka öppningar vid takkuporna, onaturligt slät sten och för kantiga blombuskar. De ändrades till C. I C är det stora lövträdet från den senare lasern också synligt. Se studio/play96C_0.jpg och play96C_2.jpg för kommunens två ungefärliga vinklar. Andra kontroller finns i play96C_3.jpg, play96C_4.jpg, play96C_13.jpg, play96C_key8.jpg och play96C_key13.jpg. Stenfärgen ljusades efter C eftersom texturen mörkade materialet mer än förväntat. Denna sista rena färgändring har kompilerats och lämnats till den gemensamma visuella granskningen.
* Manuellt W-prov med byte mellan första och tredje person. Från x674 snett över trappans kant minskade största höjdförändring från 21,6 cm i A till 3,0 cm i C. Rakt genom trappan var största höjdsteg 1,6 cm. Båda tomtproven stannar framför det nya staketet. Inga konsolfel i C. Se play96Cwalk.json och play96Cterrain.json.
* Mätt i Chrome 1024 × 648, 40 intervall per vy. Från stranden vid x674,95 z172,18 blev det 59,6 fps, 576 anrop och 1 236 938 trianglar mot tidigare 60,02, 547 och 1 279 088. Vid x673 z185,6 nära skylten blev det 59,72 fps, 461 anrop och 1 136 191 trianglar jämfört med 59,58, 427 och 1 087 865. Detta är korta stickprov. Triangelantalet avser hela vyn och varierar också med dolda och synliga objekt.
