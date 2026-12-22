# AlexaVolt

Static Astro website for [alexavolt.ro](https://www.alexavolt.ro/).

## ONE România mock-ups

The source for the four mock-ups is in `oneromania0/`, `oneromania1/`, `oneromania2/` and `oneromania4/`. The main build compiles them and includes them at the corresponding paths. GitHub Actions installs their dependencies and publishes the combined site on each push to `main`.

For a local production build, use Node.js 22.23.4 or newer and install all five projects' dependencies first:

```sh
npm install --legacy-peer-deps
npm ci --prefix oneromania0
npm ci --prefix oneromania1
npm ci --prefix oneromania2
npm ci --prefix oneromania4
npm run build
```

Use `npm run preview` to view the combined build. The main development server does not build the mock-ups; run `npm run dev` inside a mock-up directory to work on it separately.

## Design and content

- Shared colours, typography, buttons, responsive navigation and contact controls live in [global.css](src/styles/global.css). Existing blue Tailwind utilities map to the green brand palette so articles and service pages stay consistent.
- [Header](src/components/Header.astro), [Footer](src/components/Footer.astro) and [Layout](src/layouts/Layout.astro) are shared across pages. Primary navigation is defined in [navigation.ts](src/data/navigation.ts); guides, FAQs and prices remain available in the footer and mobile menu.
- Use the typed [Icon](src/components/Icon.astro) component for decorative line icons. Controls still need visible labels or accessible names.
- The [homepage](src/pages/index.astro) features existing project photography, services, credentials, the working process and coverage. Keep photo descriptions accurate; add customer reviews only when genuine, approved content and a verifiable source are available.
- The quote CTAs link to the form on the [contact page](src/pages/contact.astro). It keeps the existing Formspree endpoint; do not submit test enquiries to the live service.
- Analytics loads only after explicit acceptance. Cookie preferences can be reopened in the footer. The consent card sits above the mobile contact bar.
- Respect reduced-motion preferences and retain visible keyboard focus. Mobile navigation uses a native modal dialog for focus containment and Escape dismissal.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Design validation

Run `npm run build`, then check the homepage, contact page and portfolio at narrow mobile, tablet and desktop widths. Verify that the hero quote button is visible without scrolling on a typical phone after cookie dismissal, navigation works by keyboard, project images load, anchor links resolve, and the cookie card does not overlap the mobile call/WhatsApp bar.
