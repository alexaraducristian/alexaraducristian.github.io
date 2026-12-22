# ONE România — varianta 4

Variantă demonstrativă Astro, inclusă în build-ul site-ului principal la `/oneromania4/`.

```sh
npm ci
npm run dev
```

Primele două portrete sunt importate din `../src/assets/images/brands/`, iar al treilea este un substituent. Membrii și descrierile alternative se actualizează în `../src/components/OneRomaniaTeamMembers.astro`. Siglele demonstrative sunt în `public/brands/`, iar lista și descrierile alternative sunt în `../src/components/OneRomaniaInstitutionLogos.astro`; colaborările trebuie confirmate. Imaginea principală este importată din `../src/assets/images/Evaluator-Iasi-2048x1148.jpg`.

Imaginea principală se deplasează și se mărește alternativ; animația este dezactivată când este preferată mișcarea redusă.

Pagina `solicita-oferta/` folosește componenta comună `../src/components/OneRomaniaQuote.astro`; câmpurile sunt demonstrative și nu transmit solicitări. Datele de contact și mecanismul de trimitere trebuie configurate înainte de utilizare.

Indicatorii din `src/pages/index.astro` sunt exemple și trebuie înlocuiți numai cu date verificate. Animația păstrează valorile finale dacă JavaScript este indisponibil sau dacă utilizatorul preferă mișcare redusă.

Harta este ilustrativă și nu confirmă aria de activitate. `public/harta-romania.svg` este o adaptare simplificată a limitelor administrative [Natural Earth 1:10m](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/), date în domeniul public. Sunt evidențiate județele Suceava, Botoșani, Iași, Neamț și Vaslui.
