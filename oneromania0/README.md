# ONE România — varianta 0

Variantă demonstrativă Astro, publicată la `/oneromania0/` prin build-ul site-ului principal.

```sh
npm ci
npm run dev
```

Primele două portrete sunt importate din `../src/assets/images/brands/`, iar al treilea este un substituent. Membrii și descrierile alternative se actualizează în `../src/components/OneRomaniaTeamMembers.astro`. Siglele demonstrative sunt în `public/brands/`, iar lista și descrierile alternative sunt în `../src/components/OneRomaniaInstitutionLogos.astro`; colaborările trebuie confirmate. Imaginea principală este importată din `../src/assets/images/Evaluator-Iasi-2048x1148.jpg`.

Pagina `solicita-oferta/` folosește componenta comună `../src/components/OneRomaniaQuote.astro`; câmpurile sunt demonstrative și nu transmit solicitări. Datele de contact și mecanismul de trimitere trebuie configurate înainte de utilizare.

Indicatorii din `../src/components/OneRomaniaExperience.astro` sunt demonstrativi și trebuie înlocuiți numai cu date verificate. Harta este ilustrativă și nu confirmă aria de activitate; `public/harta-romania.svg` adaptează datele [Natural Earth 1:10m](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/), aflate în domeniul public.
