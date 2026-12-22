# ONE România — varianta 2

Site static Astro, cu o direcție vizuală contemporană, destinată serviciilor de evaluare și consultanță.

## Dezvoltare

```sh
npm ci
npm run dev
npm run build
```

Site-ul este publicat la `https://www.alexavolt.ro/oneromania2/` împreună cu site-ul principal. După instalarea dependențelor conform README-ului principal, build-ul de la rădăcina depozitului compilează automat această variantă. Un push în `main` declanșează publicarea întregului site.

Navigarea și detaliile serviciilor sunt interne. Pagina `solicita-oferta/` folosește componenta comună `../src/components/OneRomaniaQuote.astro`; câmpurile sunt demonstrative și nu transmit solicitări. Configurați datele de contact și un canal verificat înainte de lansarea comercială. Logo-ul este stocat local, cu fundal transparent și culori adaptate temei. Textele și serviciile trebuie validate de companie.

Primele două portrete sunt importate din `../src/assets/images/brands/`, iar al treilea este un substituent. Membrii și descrierile alternative se actualizează în `../src/components/OneRomaniaTeamMembers.astro`. Siglele demonstrative sunt în `public/brands/`, iar lista și descrierile alternative sunt în `../src/components/OneRomaniaInstitutionLogos.astro`; colaborările trebuie confirmate.

Imaginea principală este importată din `../src/assets/images/Evaluator-Iasi-2048x1148.jpg`.

Imaginea principală se deplasează și se mărește alternativ; animația este dezactivată când este preferată mișcarea redusă.

Indicatorii din `../src/components/OneRomaniaExperience.astro` sunt demonstrativi și trebuie înlocuiți numai cu date verificate. Harta este ilustrativă și nu confirmă aria de activitate; `public/harta-romania.svg` adaptează datele [Natural Earth 1:10m](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/), aflate în domeniul public.