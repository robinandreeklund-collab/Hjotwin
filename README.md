# Hjotwin · Hjo i 3D

Utforska Stora torget, Hamngatan, Hjoån, hamnen, Stadsparken och Strandpromenaden i webbläsaren. Gå i första eller tredje person, följ en promenad, sitt vid Vättern eller dyk från ytan till en tolkning av två vrak.

![Fiskaregränd 1 från gatan i Hjo](studio/joint96ok/top.jpg)

[V97 · Stora torget 4–7](V97.md) · [Öppna hörntrappan lokalt](http://127.0.0.1:8745/city98.html#trappa97)

[V98 · Kyrkogården, Torggatan och Jönköpingsvägen](V98.md) · [Öppna allén lokalt](http://127.0.0.1:8745/city98.html#kapell98)

## Starta på din dator

Klona repot. Den färdigbyggda stadsvandringen kräver Python 3, en webbläsare med WebGL 2 och hårdvaruacceleration. Projektet har provats med Python 3.13 och Chrome på Windows. Använd en ledig port 8745.

```sh
git clone https://github.com/robinandreeklund-collab/Hjotwin.git
cd Hjotwin/studio
python -B v33start.py
```

Servern lyssnar på 127.0.0.1. Den öppnar [stadsvandringen](http://127.0.0.1:8745/city98.html) och uppdaterar lokala datafiler från externa tjänster. Stoppa den med Ctrl+C. För att prova utan bakgrundshämtarna kan du i stället köra `python -m http.server 8745 --bind 127.0.0.1` i studio och öppna länken. Då fungerar inte bokningssökningen. Väder och externa länkar behöver internet.

| Utforska | Så gör du |
| --- | --- |
| [Strandpromenaden](http://127.0.0.1:8745/city98.html#folk95) | WASD eller piltangenter, dra för att se dig omkring, Skift för högre fart |
| [Långbänken](http://127.0.0.1:8745/city98.html#bank94) | V växlar kamera, H döljer menyer, M öppnar kartan |
| [Badtermometern](http://127.0.0.1:8745/city98.html#temp91) | Se senaste hämtade temperatur när uppgiften är tillgänglig |
| [Under Vättern](http://127.0.0.1:8745/deep53.html) | Välj Matilda eller Hajen, dyk från bojen |
| [Hjo Hem](http://127.0.0.1:8745/hem53.html) | Lokalt uppdaterad bevakning med ett urval av bostäder |
| [Bussar](http://127.0.0.1:8745/city98.html#buss89) | Simulering utifrån tidtabellsdata. Fordonspositionerna är uppskattade |

## Bygga och testa

Använd Node.js 24 med npm och kör följande i studio. För gångprovet behövs installerad Google Chrome och en redan startad lokal server. Rbok använder också Playwright.

```sh
npm ci
npm run build
npm test
```

[Byggfilen](studio/city98build.mjs) visar exakt vilka moduler som används. De kombineras i angiven ordning av esbuild. Redigera källmodulerna och bygg om. De två färdiga JS-paketen för stadsvandring och vrak är incheckade. Historiska bearbetningsskript kan kräva originaldata och äldre versioner som inte ingår i denna leverans.

## Teknik och innehåll

| Del | Lösning |
| --- | --- |
| 3D och underlag | Blender, Python, geometri från OpenStreetMap, höjder och ortofotoreferenser från Lantmäteriet. [Hämta grundmodellen i Blender](https://github.com/robinandreeklund-collab/Hjotwin/releases/tag/v96) |
| Grafik | Three.js r188, WebGL 2, GLSL, PBR-material, instansiering, avståndsberoende detaljnivåer och separata skuggpass |
| Rörelse | Rapier, three-mesh-bvh, skelettanimation och fotplacering mot marken |
| Miljö | SunCalc, väderdata och manuella väderlägen, sjöreflektioner, nederbörd, three.quarks och rumsligt ljud med Web Audio |
| Laddning | En första del av fönster och snickerier ligger i 18 komprimerade rutor om 144 × 144 meter. Systemet förladdar i rörelseriktningen och frigör avlägsna rutor. Mark och husvolymer laddas fortfarande vid start |
| Data | Python-server, SMHI, Open-Meteo, HaV, Hjo Energi, lokal Rbok-sökning och bostadsbevakning. Västtrafiks valfria klient använder miljövariablerna VT_CLIENT_ID och VT_CLIENT_SECRET i bus89live.py |

[Versionsrapport](V96.md) · [Husinventering](fasad96.md) · [Sökbar karta att öppna lokalt](fasad96.html) · [Källor](SOURCES.md) · [Äldre arbetsrapporter](history/)

Blenderfilen är basmodellen V2. Senare detaljmodellering, fasader, väder, ljud, rörelse och tjänster byggs i webbappen. Allt i staden är inte verifierat. Fasader, människor och trafik är delvis tolkningar. Kontrollera alltid öppettider, trafik, badråd och bokningar hos respektive källa. Vrakvyn är schematisk och ska inte användas för navigation eller dykplanering.
