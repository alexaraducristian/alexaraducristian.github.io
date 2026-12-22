import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  site: 'https://www.alexavolt.ro',
  base: '/oneromania1',
  trailingSlash: 'always',
  vite: {
    server: {
      fs: {
        allow: [
          fileURLToPath(new URL('.', import.meta.url)),
          fileURLToPath(new URL('../src/assets/images/Evaluator-Iasi-2048x1148.jpg', import.meta.url)),
          fileURLToPath(new URL('../src/assets/images/brands/Evaluator-Iasi-1.jpg', import.meta.url)),
          fileURLToPath(new URL('../src/assets/images/brands/Evaluator-Iasi-2.jpg', import.meta.url)),
          fileURLToPath(new URL('../src/components/OneRomaniaHeroAnimation.astro', import.meta.url)),
          fileURLToPath(new URL('../src/components/OneRomaniaInstitutionLogos.astro', import.meta.url)),
          fileURLToPath(new URL('../src/components/OneRomaniaExperience.astro', import.meta.url)),
          fileURLToPath(new URL('../src/components/OneRomaniaPresence.astro', import.meta.url)),
          fileURLToPath(new URL('../src/components/OneRomaniaTeamMembers.astro', import.meta.url)),
          fileURLToPath(new URL('../src/components/OneRomaniaQuote.astro', import.meta.url)),
          fileURLToPath(new URL('../src/scripts/one-romania-counters.ts', import.meta.url)),
        ],
      },
    },
  },
});
