# Stat-stat: companiile statului român

Hartă interactivă a principalelor companii de stat: ce sunt, cui aparțin, care sunt strategice și care nu, unde au sediile și punctele de lucru, cât câștigă sau pierd, cât valorează cele listate la bursă și care s-ar putea comasa.

**Site: [mihaiandreicut.github.io/stat-stat](https://mihaiandreicut.github.io/stat-stat/)** · [Statistici](https://mihaiandreicut.github.io/stat-stat/#statistici) · [Strategice sau nu](https://mihaiandreicut.github.io/stat-stat/#strategice) · [Pe ministere](https://mihaiandreicut.github.io/stat-stat/#structura) · [Hartă](https://mihaiandreicut.github.io/stat-stat/#harta) · [Comasări](https://mihaiandreicut.github.io/stat-stat/#comasari) · [Propuneri](https://mihaiandreicut.github.io/stat-stat/#propuneri) · [Noile companii](https://mihaiandreicut.github.io/stat-stat/#noi) · [Bursă](https://mihaiandreicut.github.io/stat-stat/#bursa)

| | |
|---|---|
| **1.346** întreprinderi publice monitorizate de AMEPIP | **8,88 mld. lei** profit net 2025 la Hidroelectrica, Romgaz și Nuclearelectrica |
| **143,3 mld. lei** valoarea de bursă a pachetelor statului în companiile listate pe care le controlează | **25 din 37** companii mari sunt strategice; 10 nu sunt |
| **15** perechi de companii cu profil suprapus peste 50% | **2** comasări recomandate, **2** de analizat, **5** nerecomandate |
| **37 → 26** companii în portofoliul central, după propuneri | **3** închideri, **8** listări, **7** comasări, **5** restructurări |

## Cum arată

[![Antetul: cifrele cheie și rețeaua companiilor pe harta României](img/capturi/antet.jpg)](https://mihaiandreicut.github.io/stat-stat/)

| Strategice sau nu | Harta, cu sediile și punctele de lucru |
|---|---|
| [![Companiile împărțite în strategice, în decizie și nestrategice](img/capturi/strategice.jpg)](https://mihaiandreicut.github.io/stat-stat/#strategice) | [![Harta României cu sediile, centralele, fabricile, minele și porturile](img/capturi/harta.jpg)](https://mihaiandreicut.github.io/stat-stat/#harta) |

| Comasările propuse | Fișa unei companii | Pe telefon |
|---|---|---|
| [![Perechile de companii cu profil apropiat și verdictul pentru fiecare](img/capturi/comasari.jpg)](https://mihaiandreicut.github.io/stat-stat/#comasari) | [![Fișa Hidroelectrica, cu punctele de lucru](img/capturi/fisa.jpg)](https://mihaiandreicut.github.io/stat-stat/#harta) | [![Pagina pe telefon](img/capturi/telefon.jpg)](https://mihaiandreicut.github.io/stat-stat/) |

| Propunerile pentru fiecare companie | Noile companii |
|---|---|
| [![Ce s-ar face cu fiecare dintre cele 37 de companii](img/capturi/propuneri.jpg)](https://mihaiandreicut.github.io/stat-stat/#propuneri) | [![Cele zece companii noi și portofoliul după reformă](img/capturi/noi.jpg)](https://mihaiandreicut.github.io/stat-stat/#noi) |

Capturile sunt din 3 decembrie 2026.

## Ce e în proiect

O singură pagină, `index.html`, cu opt vederi (legături directe prin `#statistici`, `#strategice`, `#structura`, `#harta`, `#comasari`, `#propuneri`, `#noi`, `#bursa`):

- **Statistici** — cifrele oficiale despre tot portofoliul (AMEPIP, raportul Guvernului) și analiza celor 37 de companii: câte sunt strategice, unde se face profitul, cine câștigă și cine pierde, mixul pe ministere, valoarea de bursă a pachetelor statului.
- **Strategice sau nu** — grila Guvernului din decembrie 2025 (strategic esențial, necesar dar ineficient, comercial, neviabil, suprapus), aplicată fiecărei companii. Încadrările din raportul-pilot de reformă (aprilie 2026) sunt marcate „oficial”; restul sunt ale autorului, după aceleași criterii.
- **Pe ministere** — companiile grupate pe autoritatea tutelară, cu căutare și ordonare.
- **Hartă** — sediile și principalele puncte de lucru (centrale, fabrici, mine și saline, porturi, sucursale regionale), colorate după minister sau după clasificare.
- **Comasări** — scorul de suprapunere tematică pentru fiecare pereche de companii controlate de stat (domeniu 10%, resursă sau mod 50%, funcție 40%), cu prag reglabil și verdict argumentat pentru fiecare pereche peste 50%.
- **Propuneri** — ce s-ar putea face cu fiecare dintre cele 37 de companii: păstrare și investiții, listare de pachete minoritare, comasare, reorganizare, restructurare, investiție financiară, vânzare sau închidere, cu motivul pentru fiecare. Sunt propunerile autorului, pornind de la clasificare, de la comasări și de la raportul-pilot al Guvernului.
- **Noile companii** — cele zece companii care rezultă din comasări și reorganizări, cu numele propus, din ce se formează, ce conțin, acționariatul și primii pași: Aeroporturile României, Drumurile Naționale ale României, Grupul Aerospațial Român, Oltenia Energie, Tranziția Jiu–Oltenia, Termoficare București, Romarm Grup, Romsilva și Lemn Romsilva, CFR SA extinsă; plus portofoliul central de 26 de companii după reformă.
- **Bursă** — companiile cu acționariat de stat listate la BVB: participația statului, capitalizarea, valoarea pachetului statului, profitul 2025, P/E și lista de listări analizate de Guvern.

Fiecare companie are o fișă (dialog) cu clasificarea și motivul ei, cifrele, punctele de lucru și o hartă mică.

Datele sunt în `date/companii.json` și `date/companii.csv`. Articolul pentru Substack, cu titlul, subtitlul și textul gata de copiat, e în `articol/` ([pe site](https://mihaiandreicut.github.io/stat-stat/articol/)); textul simplu e în `articol/corp.html`, iar imaginile în `img/articol/`. Site static, fără build la rulare: se deschide direct sau prin GitHub Pages.

## Cum se reface

Datele sursă sunt în `unelte/data.js`, iar pagina în `unelte/template.html`:

```bash
cd unelte
npm i world-atlas@2 topojson-client d3-geo
node build_geo.js     # proiectează conturul României și coordonatele
node construieste.js  # scrie index.html și date/companii.json
```

## Surse și limite

- Capitalizarea: acțiuni × prețul de referință din componența indicelui BET-NG la 27.11.2026 (BVB).
- Numărul de întreprinderi: raportul trimestrial AMEPIP Q1 2026.
- Clasificarea și comasările: grila Guvernului (decembrie 2025) și raportul-pilot pentru 22 de companii (aprilie 2026); restul încadrărilor și toate scorurile de suprapunere sunt ale autorului.
- Profiturile 2025: rapoartele companiilor la BVB și presa economică; „ult. an” înseamnă ultimul an din raportul de reformă.
- Participațiile statului: rapoartele companiilor și analiza OCDE privind guvernanța întreprinderilor de stat din România; pot să se fi schimbat între timp.
- Harta acoperă 37 de companii mari de la nivel central, nu toate cele 1.346 de întreprinderi publice, iar punctele de lucru sunt doar cele principale.

Conturul României: Natural Earth, prin pachetul `world-atlas`.
