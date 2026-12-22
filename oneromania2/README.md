# ONE România — varianta 2

Site static Astro, cu o direcție vizuală contemporană, destinată serviciilor de evaluare și consultanță.

## Dezvoltare

```sh
npm ci
npm run dev
npm run build
```

Site-ul este publicat la `https://www.alexavolt.ro/oneromania2/` împreună cu site-ul principal. După instalarea dependențelor conform README-ului principal, build-ul de la rădăcina depozitului compilează automat această variantă. Un push în `main` declanșează publicarea întregului site.

Navigarea și detaliile serviciilor sunt interne. Secțiunea de contact este demonstrativă și nu transmite solicitări; configurați un canal verificat înainte de lansarea comercială. Logo-ul este stocat local, cu fundal transparent și culori adaptate temei. Textele și serviciile trebuie validate de companie.

Fotografiile echipei și siglele instituțiilor sunt substituenți demonstrativi. Pentru înlocuire, adăugați imaginile în `public/` și actualizați listele `members` și `partners` din `src/pages/echipa.astro` și `src/pages/index.astro`, inclusiv descrierile alternative.

Imaginea principală este importată din `../src/assets/images/Evaluator-Iasi-2048x1148.jpg`.

Imaginea principală se deplasează și se mărește alternativ; animația poate fi pusă pe pauză și este dezactivată când este preferată mișcarea redusă.