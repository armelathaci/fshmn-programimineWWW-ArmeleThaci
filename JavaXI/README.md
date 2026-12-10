# Java XI — Katalogu i aktiviteteve

## Çfarë realizova

Ndërtova një katalog React me tetë aktivitete, të paraqitura nga komponentët
`App`, `FilterBar` dhe `ActivityCard`. Kërkimi kontrollohet me `useState` dhe
filtron sipas emrit ose kategorisë. Katalogu tregon numrin e rezultateve dhe
një mesazh kur kërkimi nuk gjen aktivitet. Të dhënat ruhen veçmas në
`src/data.js`, ndaj ndryshimet aty shfaqen në kartat përkatëse.

## Si hapet projekti

Kërkohet Node.js `^20.19.0` ose `>=22.12.0`. Nga ky folder ekzekuto:

```sh
npm install
npm run dev
```

Hap adresën lokale që paraqet Vite. Për të kontrolluar ndërtimin e prodhimit:

```sh
npm run build
```

## Testet e pranimit

| Hyrja / veprimi | Rezultati i pritur | Rezultati i marrë |
| --- | --- | --- |
| Hap katalogun pa kërkim | Shfaqen 8 aktivitete | U shfaqën 8 karta dhe numri 8 nga 8 |
| Kërko `POSTER` | Shfaqet vetëm “Poster me tipografi” | U shfaq 1 rezultat, “Poster me tipografi” |
| Kërko `zzzz` | Shfaqet mesazhi për mungesë rezultatesh | U shfaqën 0 rezultate dhe mesazhi bosh |
| Ndrysho titullin në `src/data.js` | Përditësohet titulli i kartës përkatëse | Titulli i kartës u përditësua pas ndryshimit të përkohshëm |

## Reflektimi

Përdorimi i komponentëve e ndan paraqitjen e kartës nga kërkimi dhe lista.
`useState` e mban fushën të sinkronizuar me ndërfaqen, ndërsa lista e filtruar
llogaritet gjatë renderimit pa manipulim manual të DOM-it. `key={activity.id}`
ndihmon React të identifikojë çdo kartë në listë.

## Deklarimi i AI dhe burimeve

U përdor GitHub Copilot për ndihmë në organizimin dhe implementimin e
komponentëve, stilimit dhe README-së; kodi u kontrollua dhe u testua lokalisht.
Burimi fillestar i të dhënave dhe kërkesave është arkivi i detyrës javore XI.
Nuk përdoren imazhe ose asete të jashtme.
