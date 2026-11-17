// src/data/navigation.ts
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const headerData = {
  links: [
    { text: 'Servicii', href: `${base}/servicii/` },
    { text: 'Fotovoltaice', href: `${base}/servicii/panouri-fotovoltaice/` },
    { text: 'Lucrări', href: `${base}/portofoliu/` },
    { text: 'Despre noi', href: `${base}/despre-noi/` },
    { text: 'Contact', href: `${base}/contact/` },
  ],
};
